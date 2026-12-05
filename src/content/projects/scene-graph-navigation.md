---
title: Scene-graph navigation with dynamic sensing
result: Object relations for a robot's 3D scene graph. Geometry alone now finds the right support parent for 84.4% of 539 labelled objects, ahead of a learned 2D model.
summary: Final-year project. A Unitree Go2 builds an open-vocabulary 3D scene graph from RGB video, keeps it current when people move things between visits, and navigates to objects named in plain language. My part is the relations between objects and how they are evaluated.
category: robotics
period: 2026 - present
role: Object relations, relation updates and their evaluation; navigation from the scene graph to the Go2 in Isaac Sim.
team: Team of four, supervised by Dr. Peshala Jayasekara, University of Moratuwa
stack: [Python, Open3D, PyTorch, ROS 2, Isaac Sim, Unitree Go2]
metrics:
  - value: 84.4%
    label: right support parent, geometry only (539 objects, 3DSSG)
  - value: 88.9%
    label: with the geometry and learned hybrid
  - value: 53% to 71%
    label: right object picked by the planner when the graph holds the relation
repo: https://github.com/Scene-Graph-Navigation-Dynamic-Sensing/Scene-Graph-Navigation-with-Dynamic-Sensing
links:
  - label: Scene-graph generation
    href: https://github.com/Scene-Graph-Navigation-Dynamic-Sensing/Scene-Graph-Generation
  - label: Task planning
    href: https://github.com/Scene-Graph-Navigation-Dynamic-Sensing/Task-Planning
  - label: Weekly progress slides
    href: https://drive.google.com/drive/folders/1jU2zZIUqDKuFvfQnBfMztlfEsAZtqVWy
cover: ../../assets/p/graph_overlay.jpg
coverAlt: Living room rendered in simulation with scene-graph object labels such as sofa, desk, monitor and lamp, and relation edges drawn between them.
featured: true
order: 1
---

## The problem

A robot told to "go to the cup on the table" needs more than a list of object names. It needs to know which objects support, contain or hang on which others, and it needs that knowledge to stay correct when someone moves the table while the robot is away.

Our pipeline turns RGB video into a 3D scene graph: monocular depth, DROID-SLAM poses, panoptic segmentation, open-vocabulary naming and multi-view fusion. When I joined the relations work, every edge in the graph came from one DoVSG-style rule set (`on`, `inside`, `belongs`, `next to`), and the task planner ignored relation types entirely.

## What I built

- **More relation types from geometry.** Wall anchors, `attached to`, `hanging on`, `above` and `leaning against`, all computed from 3D points in a gravity-aligned frame. Flat objects such as pictures and mirrors needed contact measured against the wall plane rather than mesh vertices.
- **A local-top support test.** Pillows on a bed and cushions on a sofa were often left with no support, because the headboard or backrest put the support's top far above them. Measuring the support's height directly under the object fixed most of these.
- **Relation updates between visits.** Rules for what happens to children when their support moves or disappears: unseen children of a removed support are inferred removed, children found on a moved support move with it, and anything uncertain is marked stale so the robot rechecks it instead of guessing.
- **Relations in the planner.** The room description sent to the language-model planner now carries each object's relation to its receptacle, side edges and stale status.

![Diagram of the local-top support test, which measures the support's surface directly beneath the object](../../assets/p/diagram_local_top.png)

*The local-top test. A headboard sets the bed's overall top, so the rule measures the surface under the pillow instead.*

## How it was measured

I built the evaluation harness so every change is scored against human labels, not against my own expectations.

**3RScan with 3DSSG labels.** 60 real RGB-D scans with human-labelled relations. Every method gets the same ground-truth object segmentation, so only the relation step is compared. The baseline is RelateAnything, a learned 2D scene-graph model, with its scores pooled over every frame that shows both objects.

![Bar chart: right support parent on 539 objects. Geometry before 79.6%, geometry with local top 84.4%, RelateAnything 81.4%, hybrid 88.9%](../../assets/p/support_accuracy.png)

| Method | Right support parent | Right parent and type |
| --- | ---: | ---: |
| Geometry (before) | 79.6% | 78.8% |
| Geometry with local top | 84.4% | 81.1% |
| RelateAnything | 81.4% | 78.3% |
| Hybrid (geometry, learned where confident) | 88.9% | 82.7% |

The local-top change corrected 27 objects and broke 1 (McNemar exact test, p = 2 x 10⁻⁷; bootstrap 95% interval of the gain +2.9 to +7.1 points). 19 scans improved and none got worse. Every annotated `attached to` and `above` edge the geometry produced agrees with 3DSSG.

**Do relations help pick the right object?** 98 queries generated from 3DSSG name one object by a relation only it has, such as "the curtain hanging on the wall". The planner answers each one twice from the same scene graph, with and without relations, using qwen2.5:7b at temperature 0.

![Grounding results: right-object rate with names only versus names and relations](../../assets/p/grounding.png)

When the graph holds the relation the user refers to, the right-object rate rises from **53% to 71%**. When it does not, both modes stay near chance. That result says where to spend effort next: relation recall, not the prompt.

**Changes between visits.** On Infinigen scenes where objects are moved, removed or taken away in groups, I compared our updates with a DoVSG baseline. The finding was uncomfortable and useful: most changed objects were never detected in the first place, so perception, not relation logic, limits update accuracy today.

![Infinigen scene before and after a group of objects is removed](../../assets/p/infinigen_group_remove.jpg)

## Navigation from the scene graph

Task planning turns a command into a target point. Navigation has to get the Go2 there safely using only the map the pipeline already built. I wrote the planner as its own module, run like task planning once a scene is captured, and saved its output the same way every other stage does.

![Planner architecture: the scene graph and its 3D map become a 2D occupancy grid; A* plans from the start position to the target from task_plan.json and outputs waypoints](../../assets/p/fyp-nav-planner.svg)

- **Occupancy grid:** slice the 3D voxel map at robot height and inflate obstacles by the robot radius.
- **A\* search:** plan from the start to the target, then simplify the raw path into a few waypoints with heading.
- **Output:** a waypoint list and a visualisation image, saved with the scene.

![Warehouse scene in Isaac Sim beside the voxel map built from it, 448,472 occupied voxels at 5 cm](../../assets/p/fyp-nav-warehouse-map.jpg)

*Left, the Isaac Sim warehouse the robot records. Right, the voxel map the planner slices into a grid.*

### Running it on the Go2 in Isaac Sim

![Execution loop: command, task planning with Gemini, A* planner, waypoints, waypoint follower, Go2 in Isaac Sim, with odometry fed back to the follower](../../assets/p/fyp-nav-exec.svg)

The follower uses DovSG's method, turn then drive with PID, but reads the simulator's true pose every step so errors do not build up. For "go to the forklift", the robot walked the whole route with no teleoperation:

| Walked | Mean distance from the planned path | Stop distance from the target |
| ---: | ---: | ---: |
| 15.4 m | 0.15 m | 1 m |

![Plot of the planned A* waypoints and the path the Go2 walked to the forklift, ending at the stop point 1 m short of it](../../assets/p/fyp-nav-walked.png)

*Blue: planned A\* path. Orange: the path the Go2 walked. Green star: stop point. Red: the forklift.*

**What I fixed on the way**

- The robot ignored small commands, so the follower now enforces a minimum of 0.2 m/s and 0.4 rad/s.
- It kept moving after the goal, so the follower sends stop commands at the end.
- It stopped too close to the object, so it now stops 1 m away.
- Foxglove lagged 10 to 15 s behind, so I published lighter copies of the LiDAR and depth topics.

**Still open:** a map built from estimated depth missed an obstacle and the robot got stuck, and the simulated depth camera discards everything within 1 m. Next is rebuilding the map with simulated depth and running navigation while the scene graph updates.

The simulator itself, its remote setup and its environments are on the [Isaac Sim page](/projects/isaac-go2-ros2).

## What I would do next

- Check the local-top threshold on held-out scans. It was chosen from two values on the same 60 scans.
- Raise recall for wall-mounted objects, the main source of grounding misses.
- Show the full loop on the Go2: a relation-grounded goal, a stale object, a recheck.

Team project. The perception and fusion pipeline, dynamic-update core and Infinigen tooling belong to my teammates; the relation rules, update rules, their evaluations, and the navigation planner and follower are mine.
