---
title: AWS ECS infrastructure in Terraform
result: Modular Terraform for containers on ECS across availability zones, mixing Fargate, Fargate Spot and EC2 capacity providers behind a load balancer.
summary: Infrastructure as code for running containerised services on AWS, with private networking and auto scaling for both tasks and instances.
category: cloud
period: 2025
role: Solo project
stack: [Terraform, AWS ECS, Fargate, ALB]
repo: https://github.com/rivindu02/TF-ECS
links:
  - label: Serverless API on Lambda
    href: https://github.com/rivindu02/Serverless-AWS-Lambda-SAM-
order: 20
---

- Multi-AZ VPC with private subnets and a NAT gateway.
- Hybrid capacity: Fargate, Fargate Spot and EC2, chosen per service for cost.
- Application Load Balancer and auto scaling for containers and instances.
- A companion project runs an Express and TypeScript API on AWS Lambda with SAM and the Lambda Web Adapter.
