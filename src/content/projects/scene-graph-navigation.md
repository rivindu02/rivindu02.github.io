---
title: Scene-graph navigation with dynamic sensing
result: Object relations for a robot's 3D scene graph. Geometry alone now finds the right support parent for 84.4% of 539 labelled objects, ahead of a learned 2D model.
summary: Final-year project. A Unitree Go2 builds an open-vocabulary 3D scene graph from RGB-D video, keeps it current when people move things between visits, and navigates to objects named in plain language. Developed in Isaac Sim, now navigating with Nav2 and moving to the real Go2 with a Jetson and a ZED 2i. My part is the relations between objects, their evaluation, and the robot side, from exploration and Nav2 navigation to searching for objects that have moved.
category: robotics
period: 2026 - present
role: Object relations, relation updates and their evaluation; room exploration, object search and navigation from the scene graph to the Go2, including the C++ node that sends scene-graph targets to Nav2.
team: "Team of four, University of Moratuwa. Supervisor: Dr. Peshala Jayasekara; co-supervisors: Prof. Ranga Rodrigo and Deepana Ishtaweera"
stack: [Python, C++, ROS 2 Humble, rclcpp, rclpy, tf2, Nav2, gtest, colcon, Open3D, PyTorch, Isaac Sim, Unitree Go2, NVIDIA Jetson]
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
  - label: scene_graph_nav (C++ Nav2 bridge)
    href: https://github.com/Scene-Graph-Navigation-Dynamic-Sensing/Scene-Graph-Navigation-with-Dynamic-Sensing/tree/feat/scene-graph-nav-ros2/ros2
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

<video data-loop muted loop playsinline preload="none" poster="/media/sg-object-names-poster.jpg" aria-label="Replica room_0 side by side: object names predicted by our pipeline on the left, Replica ground truth on the right">
  <source src="/media/sg-object-names.webm" type="video/webm" />
  <source src="/media/sg-object-names.mp4" type="video/mp4" />
</video>

*Object names from our pipeline (left) next to Replica's ground truth (right), played at 2.5x. Green boxes are names scored correct. Orange are names scored wrong, such as "pillow" where the label says "cushion". Perception is my teammates' work; my relations are computed on the objects it finds.*

## From simulation to the real Go2

Everything below was built and tested in simulation and on recorded scans first. The team is now moving it to the real robot:

- **Platform:** Unitree Go2 Air with an NVIDIA Jetson Orin Nano, a ZED 2i RGB-D camera and the Go2's LiDAR.
- **Where the robot is today:** it walks and poses from Unitree's phone app, and the Jetson is set up. The ROS 2 link, `go2_ros2_sdk` over WebRTC, is installed but not yet tested on the robot, so every autonomous run on this page is in simulation.
- **Sensing on hardware already works:** ZED 2i recordings captured on a Jetson have been mapped to a 1 cm voxel map and relocalised offline ([ZED 2i mapping check](/projects/zed-mapping)).
- **Navigation now runs on Nav2.** My A\* planner and waypoint follower (below) were the first end-to-end test. The scene-graph target is now a Nav2 goal, so localisation, costmaps, recovery behaviours and obstacle avoidance come from a stack built for them. The bridge between the two is my C++ node, [`scene_graph_nav`](#scene_graph_nav-the-c-bridge-to-nav2).
- **Final demonstration:** natural-language commands in a lab where objects are moved between runs, scored on task success rate and completion time against a static-map baseline.

<video data-loop muted loop playsinline preload="none" poster="/media/go2-real-poster.jpg" aria-label="The team's real Unitree Go2 waving a front leg, lying down, standing up and stretching on a tiled floor">
  <source src="/media/go2-real.webm" type="video/webm" />
  <source src="/media/go2-real.mp4" type="video/mp4" />
</video>

*The real Go2 at the RoboticGen workspace, played at 1.3x. A teammate's setup, driven by hand from the Unitree app: this shows the hardware, not our navigation.*

## What I built

- **More relation types from geometry.** Wall anchors, `attached to`, `hanging on`, `above` and `leaning against`, all computed from 3D points in a gravity-aligned frame. Flat objects such as pictures and mirrors needed contact measured against the wall plane rather than mesh vertices.
- **A local-top support test.** Pillows on a bed and cushions on a sofa were often left with no support, because the headboard or backrest put the support's top far above them. Measuring the support's height directly under the object fixed most of these.
- **Relation updates between visits.** Rules for what happens to children when their support moves or disappears: unseen children of a removed support are inferred removed, children found on a moved support move with it, and anything uncertain is marked stale so the robot rechecks it instead of guessing.
- **Relations in the planner.** The room description sent to the language-model planner now carries each object's relation to its receptacle, side edges and stale status.

![Diagram of the local-top support test, which measures the support's surface directly beneath the object](../../assets/p/diagram_local_top.png)

*The local-top test. A headboard sets the bed's overall top, so the rule measures the surface under the pillow instead.*

The core of it, from `scene_graph/builder/dovsg_relations.py`:

```python
def _local_top(other: dict, info: dict, max_penetration_m: float) -> float | None:
    """`other`'s highest point under `info`'s footprint and not above its base +
    max_penetration_m (a backrest beside a cushion does not count); None if it
    has no point there."""
    pts = other.get("points")
    if pts is None or info.get("xy_cells") is None:
        return None
    sel = np.isin(other["xy_keys"], info["xy_cells"]) & (pts[:, 2] <= info["base_z"] + max_penetration_m)
    return float(pts[sel, 2].max()) if sel.any() else None
```

Footprints are hashed into 3 cm XY cells, so the test is a set lookup rather than a mesh query. It only runs when the standard support test finds nothing, and `tests/unit/test_support_contact.py` covers the cases.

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

<video data-loop muted loop playsinline preload="none" poster="/media/sg-dynamic-room-poster.jpg" aria-label="Generated living room filmed on two passes. Books appear on the TV stand in the second pass; ground-truth object boxes are drawn below each view">
  <source src="/media/sg-dynamic-room.webm" type="video/webm" />
  <source src="/media/sg-dynamic-room.mp4" type="video/mp4" />
</video>

*One of our generated test rooms, filmed twice along nearly the same route. The books on the TV stand arrived between the passes, while the camera looked elsewhere. Below each view is the ground truth; red boxes mark objects that change during the recording.*

![Infinigen scene before and after a group of objects is removed](../../assets/p/infinigen_group_remove.jpg)

## Navigation from the scene graph: the first test

Task planning turns a command into a target point. Navigation has to get the Go2 there safely using only the map the pipeline already built. Before moving to Nav2, I wrote a small planner as its own module to prove the loop end to end: run like task planning once a scene is captured, with its output saved the same way every other stage does.

![Planner architecture: the scene graph and its 3D map become a 2D occupancy grid; A* plans from the start position to the target from task_plan.json and outputs waypoints](../../assets/p/fyp-nav-planner.svg)

- **Occupancy grid:** slice the 3D voxel map at robot height and inflate obstacles by the robot radius.
- **A\* search:** plan from the start to the target, then simplify the raw path into a few waypoints with heading.
- **Output:** a waypoint list and a visualisation image, saved with the scene.

![Warehouse scene in Isaac Sim beside the voxel map built from it, 448,472 occupied voxels at 5 cm](../../assets/p/fyp-nav-warehouse-map.jpg)

*Left, the Isaac Sim warehouse the robot records. Right, the voxel map the planner slices into a grid.*

### Running it on the Go2 in Isaac Sim

![Execution loop: command, task planning with Gemini, A* planner, waypoints, waypoint follower, Go2 in Isaac Sim, with odometry fed back to the follower](../../assets/p/fyp-nav-exec.svg)

The follower is a ROS 2 (rclpy) node using DovSG's method: turn, then drive, with PID, publishing `geometry_msgs/Twist` on `/cmd_vel`. Its controller has 8 pytest cases against a unicycle model with noise and the Go2's command dead-bands. For "go to the forklift", the robot walked the whole route with no teleoperation:

| Walked | Mean distance from the planned path | Stop distance from the target | Pose source |
| ---: | ---: | ---: | --- |
| 15.4 m | 0.15 m | 1 m | Simulator ground truth |

The pose source matters. The follower read the simulator's true pose, so this run tests the planner and the controller, not localisation. A drifting pose estimate would add its own error on top. On the real Go2 there is no true pose, which is one reason navigation moved to Nav2 with LiDAR localisation.

![Plot of the planned A* waypoints and the path the Go2 walked to the forklift, ending at the stop point 1 m short of it](../../assets/p/fyp-nav-walked.png)

*Blue: planned A\* path. Orange: the path the Go2 walked. Green star: stop point. Red: the forklift.*

**What I fixed on the way**

- The robot ignored small commands, so the follower now enforces a minimum of 0.2 m/s and 0.4 rad/s.
- It kept moving after the goal, so the follower sends stop commands at the end.
- It stopped too close to the object, so it now stops 1 m away.
- Foxglove lagged 10 to 15 s behind, so I published lighter copies of the LiDAR and depth topics.
- The simulated ZED cut away everything within 1 m, USD's default near plane, so I set it to 0.05 m.

**What this run exposed:** a map built from estimated depth missed an obstacle and the robot got stuck. Nav2's costmaps, fed by live depth, now cover that case.

### Inside a Replica scan

The same planner and follower also run inside the Replica room the scene graph was built from. A teammate aligned the scan with the simulator and recorded this run. Here the goal is the graph's painting node, given directly instead of through the language model.

<video data-loop muted loop playsinline preload="none" poster="/media/sg-go2-painting-poster.jpg" aria-label="Go2 onboard camera in Replica room_2 beside a top-down map; the robot follows an A* plan around the table to the painting">
  <source src="/media/sg-go2-painting.webm" type="video/webm" />
  <source src="/media/sg-go2-painting.mp4" type="video/mp4" />
</video>

*Left, the Go2's onboard camera at 4x. Right, the A\* plan (blue) and the walked path (red). The plan was 5.55 m, the robot walked 6.93 m, strayed at most 0.66 m from the plan, and stopped 0.72 m from the painting's centre. Pose is again the simulator's ground truth.*

## Exploring a room it has never seen

The runs above start from a finished map. I also wrote a frontier explorer, so the first mapping run needs no human driver:

- **Grid:** each round adds the new depth frames to a 2D log-odds grid of unknown, free and occupied cells.
- **Viewpoints:** edges between free and unknown space are grouped, and each group gets the reachable viewpoint whose camera view covers most of it.
- **Order:** an open travelling-salesman tour over the viewpoints, costed by walking and turning time as in FUEL. The robot walks to the first one only, then plans again.
- **Quality pass:** once no frontier is left, it goes back for surfaces it has only seen from far away, because the offline mapping needs close views to name objects.

<video data-loop muted loop playsinline preload="none" poster="/media/sg-exploration-poster.jpg" aria-label="Top-down exploration map of Replica room_0 over ten planning rounds, with the tour and the path to the next viewpoint">
  <source src="/media/sg-exploration.webm" type="video/webm" />
  <source src="/media/sg-exploration.mp4" type="video/mp4" />
</video>

*Ten planning rounds in Replica room_0 in Isaac Sim, one per second. White is free, grey unknown, blue seen up close, black seen only from far away, and orange the targets of the current round.*

## scene_graph_nav: the C++ bridge to Nav2

The A\* follower proved the loop; Nav2 has replaced it. `scene_graph_nav` is the piece in between: a C++ rclcpp node that takes the object the task planner picked, from `task_plan.json` or a topic, and drives Nav2's `NavigateToPose` action to it. Scene updates come back on a second topic, so when the graph says the target went stale, moved or was removed, the node resends or cancels the goal.

- **Goals Nav2 can reach.** A scene-graph centroid sits inside its object, so planning straight to it fails. The goal stops `standoff_distance` (0.5 m) short on the robot-to-object line and faces the object.
- **tf2 between map frames.** The scene graph has its own map frame; Nav2 plans in `map`. Each target carries its frame, and the node looks up the transform without blocking, retrying on a 100 ms tick until a send timeout.
- **Stale-object rules.** A target newly marked stale, or moved more than 0.3 m, gets a new goal at the graph's best guess; a removed target cancels the goal. A 2 s minimum resend interval stops a burst of updates from flooding Nav2.
- **Late callbacks.** Action callbacks are asynchronous, so a replaced goal's "aborted" result can arrive after the new goal is sent. Each send bumps a sequence number that every callback captures; old ones are ignored, and an old goal accepted late is cancelled.
- **The rest of the action client:** feedback logging, a goal timeout, a cancel service, a custom `SceneGraphObject` message, YAML parameters and a launch file.

The goal geometry is a pure function, so it is tested without a ROS graph:

```cpp
if (robot) {
  const double dx = target.x - robot->x, dy = target.y - robot->y;
  const double dist = std::hypot(dx, dy);
  if (dist > 1e-6) {
    yaw = std::atan2(dy, dx);
  }
  if (dist <= standoff) {          // already close: turn in place
    x = robot->x;
    y = robot->y;
  } else if (standoff > 0.0) {     // stop short on the approach line
    x = target.x - standoff * dx / dist;
    y = target.y - standoff * dy / dist;
  }
}
```

| Test | Kind | Cases |
| --- | --- | ---: |
| Goal conversion: plan parsing, tf2 transform, standoff, turn in place | gtest | 8 |
| Stale tracker: small moves, stale, seen again, removed, rate limit | gtest | 9 |
| Full node with launch_testing: first goal, resend after stale, cancel after removed, clean exit | launch_testing | 2 |

GitHub Actions builds and tests both packages on every push with `ros-tooling/setup-ros` and `action-ros-ci` (`colcon build`, `colcon test`) on Humble. The first run passed in about 4 minutes.

The simulator itself, its remote setup and its environments are on the [Isaac Sim page](/projects/isaac-go2-ros2).

## Nav2 on a legged robot with one forward camera

The A\* follower plans once on the stored map and walks it blind. Nav2 replans every second with live depth, which matters as soon as something stands where the map says floor.

<video data-loop muted loop playsinline preload="none" poster="/media/sg-nav2-vs-astar-poster.jpg" aria-label="Three routes past a basket that is not in the map: the A* follower hits it each time, Nav2 walks around it to the goal">
  <source src="/media/sg-nav2-vs-astar.webm" type="video/webm" />
  <source src="/media/sg-nav2-vs-astar.mp4" type="video/mp4" />
</video>

*Three routes recorded in Isaac Sim, with a basket that is not in the stored map. The A\* follower (blue) walks into it on all three. Nav2 (orange) goes around it and reaches the goal.*

The stock setup did not suit this robot, so I changed it:

- **Voxel layer instead of a 2D obstacle layer.** With one value per cell, a depth ray passing over a low basket erases it. With 16 levels of 5 cm, only the height of the ray is cleared and the basket stays.
- **The robot's real shape.** A 0.72 x 0.38 m footprint instead of a circle.
- **No costmap clearing as a recovery.** The only camera faces forward, so whatever is cleared behind the robot cannot be seen again. Recoveries are spin, wait and back up.
- **Controllers:** NavFn replanning at 1 Hz, regulated pure pursuit at 10 Hz, and a velocity smoother in front of the walking policy.

Pose in these runs is the simulator's ground truth.

## Searching when the object is not where memory says

A scene graph is a memory, and things move between visits. When the Go2 arrives and the vase is gone, it should look for it.

<video data-loop muted loop playsinline preload="none" poster="/media/sg-vase-search-poster.jpg" aria-label="Go2 onboard view and map: it walks to where the vase was, looks around, sees the vase on the floor elsewhere, and walks to it">
  <source src="/media/sg-vase-search.webm" type="video/webm" />
  <source src="/media/sg-vase-search.mp4" type="video/mp4" />
</video>

*One recorded run in Isaac Sim, Replica room_0. Memory puts the vase on the sideboard (red). The robot looks around, sees it on the floor, walks to it and saves the new position (green).*

- **Where to look next.** The language-model planner picks from the updated memory, with searched places left out. If it has nothing new, the robot takes the nearest unsearched object, and after that it explores.
- **Is it the target?** Every detection has to pass two tests: its name must beat the other classes in the scene, and it must look more like the remembered object than like any other object in memory. A weak match gets a second look from 1.5 m.
- **What counts as searched.** A place is ticked off only if its centre was visible in depth within 3 m and at least 4 of 8 floor points around it were seen. Hidden areas stay open.
- **From pixel to goal.** The target's position comes from the median depth of its detection box, taken through the camera, robot and simulator frames into the scene graph's frame.

### Updating the memory during the search

After every place, the new frames go to the team's change detection, and the next place is planned on the updated graph. I connected it to the search and tightened its decisions: an object is removed only when the evidence is clear, and one is added only after at least four detections.

I also made it faster. On one search run before and one after, with the same object layout, the wait for the new map after the last camera frame fell from **97 s to 18 s**, and the whole update step from 147 s to 50 s. Both were measured with the earlier CLIP-based setup and have not been repeated on the current one.

**Testing it.** A script restarts the simulator, moves objects, checks that each move really happened, gives the command and compares the result with the true position. The success rate will go here once the test has been run on the current map. Known problems so far: the robot can get stuck turning near furniture, some names in the map are wrong, and some removed objects are missed.

## Timing

Mapping is offline today. These are the measured costs on the department server (Quadro RTX 5000), for 200-frame Replica scenes:

| Stage | Time | Note |
| --- | ---: | --- |
| Whole scene graph, 8 Replica scenes | 10 to 64 min | Fusion is 85 to 95% of it; the team target is under 10 min |
| Relations (my stage) | 0.2 to 1.5 min per scene | CPU, grows with object count |
| Isaac Sim real-time factor | 0.06 to 0.4 | Depends on scene; all logs use `/clock` sim time |
| Simulated sensor rates | 50 Hz odometry and tf2, 15 Hz LiDAR, 400 Hz IMU | Matches the ZED 2i IMU rate |
| Remote visualisation lag | 10 to 15 s, then near live | After downsampled `*_viz` topics and a 2 MB Foxglove send buffer |

## What I would do next

- Check the local-top threshold on held-out scans. It was chosen from two values on the same 60 scans.
- Raise recall for wall-mounted objects, the main source of grounding misses.
- Report search success on the current map, then path error and task success with estimated pose instead of the simulator's.
- Show the full loop on the Go2: a relation-grounded goal, a stale object, a recheck.

Team project. The perception and fusion pipeline, dynamic-update core and Infinigen tooling belong to my teammates; the relation rules, update rules, their evaluations, the navigation planner and follower, the explorer, the Nav2 setup, the object search, and `scene_graph_nav` are mine.
