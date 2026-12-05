---
title: AWS private-subnet deployment with Terraform and Ansible
result: Modular Terraform for a VPC across two availability zones, with app servers in a private subnet behind a load balancer and a bastion host, provisioned by Ansible.
summary: Infrastructure for the school management API. Networking, security and compute modules, Docker on EC2, and an Ansible playbook that deploys the app.
category: cloud
period: 2026
role: Solo project
stack: [Terraform, Ansible, AWS, EC2, ALB, Docker]
repo: https://github.com/rivindu02/private-server-tf
links:
  - label: School management API
    href: /projects/school-api
order: 37
---

- **Networking:** a 10.0.0.0/16 VPC, two public subnets for the ALB and bastion, a private subnet for app servers, and a NAT gateway.
- **Security:** the ALB takes HTTP from anywhere; app servers accept traffic only from the ALB, and SSH only through the bastion.
- **Compute:** EC2 instances run the Node API and MongoDB in Docker.
- **Provisioning:** Ansible configures the instances through the bastion after `terraform apply`.
