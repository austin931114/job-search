// Quiz questions, primary topic Deployment troubleshooting practice. Original practice questions written from the source in s.
// Fields: as in the other question files, plus imp (how important the item is for a role: more, less or skip).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "dtr-01",
    "t": "deploytrouble",
    "topics": [
      "deploytrouble"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A CodeDeploy deployment to 10 instances failed after 5, with automatic rollback off. What state is the fleet in?",
    "o": [
      "Mixed: the instances that finished run the new revision, and the rest run the old one",
      "All 10 run the old revision, because CodeDeploy undid the first 5",
      "All 10 run the new revision",
      "All 10 are stopped"
    ],
    "a": [
      0
    ],
    "e": "Without automatic rollback, nothing undoes the instances that finished. Decide quickly whether to deploy the last good revision or fix and deploy again. Then find the first failed lifecycle event on a failed instance.",
    "w": [
      "",
      "That needs a rollback, and even then it is a new deployment of the old revision.",
      "The instances that were not reached never got the new revision.",
      "A failed deployment does not stop instances."
    ],
    "s": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html",
    "from": [
      "support-deploy:dtr-01"
    ]
  },
  {
    "id": "dtr-02",
    "t": "deploytrouble",
    "topics": [
      "deploytrouble"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "About 1 request in 10 fails. The service runs on 10 instances behind a load balancer. What is the most likely cause?",
    "o": [
      "One instance is unhealthy or differs from the others",
      "The load balancer is out of capacity",
      "The database is down",
      "DNS resolution is failing"
    ],
    "a": [
      0
    ],
    "e": "A failure rate that matches one share of the fleet points to one bad target: a deployment that failed on that host, a full disk, a different launch template version, or one bad Availability Zone. Check each target's health in the target group, and the load balancer access logs, which show which target served each failed request. Then take it out of service.",
    "w": [
      "",
      "A load balancer problem would usually hit requests on every target.",
      "A database outage would fail most requests, not 1 in 10.",
      "A DNS failure stops requests before they reach any instance."
    ],
    "s": "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html",
    "from": [
      "support-deploy:dtr-02"
    ]
  },
  {
    "id": "dtr-03",
    "t": "deploytrouble",
    "topics": [
      "deploytrouble"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "The same image works in staging and fails in production. What do you compare first?",
    "o": [
      "The environments: configuration, permissions, network, quotas and data",
      "The image's source code",
      "The Dockerfile",
      "The build logs"
    ],
    "a": [
      0
    ],
    "e": "If the artifact is the same, the difference is the environment: parameters, secrets and flags; roles, SCPs and key policies; subnets, routes and endpoints; quotas, load and data. First confirm it really is the same image, by digest.",
    "w": [
      "",
      "The code is the same in both. That is what the same image means.",
      "The same image was built from the same Dockerfile.",
      "One build made the image for both, so its logs cannot explain a difference."
    ],
    "s": "https://docs.aws.amazon.com/wellarchitected/latest/container-build-lens/prepare.html",
    "from": [
      "support-deploy:dtr-03"
    ]
  },
  {
    "id": "dtr-04",
    "t": "deploytrouble",
    "topics": [
      "deploytrouble"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A build passes on a developer's laptop and fails in CodeBuild with \"toomanyrequests\" while pulling a base image from Docker Hub. What is the fix?",
    "o": [
      "Pull the base image through Amazon ECR, for example with a pull through cache rule, instead of pulling from Docker Hub anonymously",
      "Turn on privileged mode",
      "Raise the build timeout",
      "Run the build in a VPC"
    ],
    "a": [
      0
    ],
    "e": "\"toomanyrequests\" is Docker Hub's pull rate limit, which shared build hosts reach more often than a laptop. Pulling through ECR, or logging in to Docker Hub with your own account, avoids it.",
    "w": [
      "",
      "Privileged mode lets Docker run. It does not change Docker Hub's limit.",
      "Waiting longer does not lift a rate limit.",
      "A VPC does not change the limit, and adds the need for a NAT gateway."
    ],
    "s": "https://docs.aws.amazon.com/AmazonECR/latest/userguide/pull-through-cache.html",
    "from": [
      "support-deploy:dtr-04"
    ]
  },
  {
    "id": "dtr-05",
    "t": "deploytrouble",
    "topics": [
      "deploytrouble"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "An Auto Scaling instance refresh failed at 40 percent, with auto rollback off. What state is the group in?",
    "o": [
      "About 40 percent of instances use the new launch template version, and the rest the old one",
      "All instances are back on the old version",
      "All instances use the new version",
      "The group was deleted"
    ],
    "a": [
      0
    ],
    "e": "Instances already replaced keep the new settings. With auto rollback on, the group would replace them back with the previous settings. Without it, roll back yourself, or fix the cause and start a new refresh.",
    "w": [
      "",
      "That only happens with a rollback.",
      "The refresh never reached the rest.",
      "A failed refresh never deletes the group."
    ],
    "s": "https://docs.aws.amazon.com/autoscaling/ec2/userguide/instance-refresh-rollback.html",
    "from": [
      "support-deploy:dtr-05"
    ]
  },
  {
    "id": "dtr-06",
    "t": "deploytrouble",
    "topics": [
      "deploytrouble"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A CI job running `terraform apply` was killed by a timeout. What do you do before running apply again?",
    "o": [
      "Make sure no run is active, release a leftover lock with force-unlock, run plan, and import anything that was created but not recorded",
      "Delete the state and start over",
      "Run apply with `-lock=false`",
      "Nothing, because Terraform resumes the killed run"
    ],
    "a": [
      0
    ],
    "e": "A killed run can leave the state lock held, and objects created in the cloud but not saved in state. Plan shows what Terraform believes is missing. If it wants to create something that already exists, import it.",
    "w": [
      "",
      "Without state, Terraform tries to create everything again.",
      "Turning off locking invites two runs to corrupt state.",
      "Terraform has no resume. The next run starts from the state as saved."
    ],
    "s": "https://developer.hashicorp.com/terraform/language/state/locking",
    "from": [
      "support-deploy:dtr-06"
    ]
  }
]);
