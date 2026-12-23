// Quiz questions, primary topic AWS core. Original practice questions written from the source in s.
// Fields: id, t (primary topic), topics, roles, q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (old track:id of every source question).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "core-25",
    "t": "aws-core",
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A web server in a public subnet is flooded with requests from one address, `203.0.113.7`. The customer wants to block that address and keep the site open to everyone else. What should they do?",
    "o": [
      "Add a deny rule for `203.0.113.7/32` to the instance's security group",
      "Add a deny rule for `203.0.113.7/32` to the subnet's network ACL, numbered lower than the rule that allows HTTPS",
      "Remove the security group rule that allows HTTPS from 0.0.0.0/0",
      "Add a deny rule for `203.0.113.7/32` to the subnet's network ACL, numbered higher than the rule that allows HTTPS"
    ],
    "a": [
      1
    ],
    "e": "A security group has allow rules only, so it cannot block one address while allowing everyone else. A network ACL has allow and deny rules and applies the lowest-numbered rule that matches, so the deny must come before the broader allow.",
    "w": [
      "Security groups have allow rules only; there is no deny rule to add.",
      "",
      "Removing the broad allow blocks every visitor, not just the one abusive address.",
      "Network ACL rules are checked in number order and the first match applies, so the earlier allow would let the address in."
    ],
    "s": "https://docs.aws.amazon.com/vpc/latest/userguide/nacl-rules.html",
    "from": [
      "aws-support-prep:core-25"
    ]
  },
  {
    "id": "core-02",
    "t": "aws-core",
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A custom network ACL allows inbound TCP 443 from 0.0.0.0/0. Clients still cannot load the site. The security group is correct. What is missing?",
    "o": [
      "An outbound rule that allows TCP 443 to 0.0.0.0/0",
      "An outbound rule that allows TCP 1024-65535 to 0.0.0.0/0",
      "An outbound security group rule that allows TCP 1024-65535",
      "An inbound rule that allows TCP 1024-65535 from 0.0.0.0/0"
    ],
    "a": [
      1
    ],
    "e": "Network ACLs are stateless, so reply traffic needs its own rule. The server replies from port 443 to the client's ephemeral port, so the outbound rules must allow TCP 1024-65535, a range that covers common clients. A security group is stateful and lets replies out by itself.",
    "w": [
      "Replies come from port 443 but go to the client's ephemeral port, so a rule for destination port 443 does not match them.",
      "",
      "Security groups are stateful and already let the reply out; the stateless network ACL is what drops it.",
      "Inbound ephemeral ports serve replies to connections the instances start themselves; this reply leaves the subnet, so it needs an outbound rule."
    ],
    "s": "https://docs.aws.amazon.com/vpc/latest/userguide/custom-network-acl.html",
    "from": [
      "aws-support-prep:core-02"
    ]
  },
  {
    "id": "core-26",
    "t": "aws-core",
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "A team creates a /28 subnet and plans to launch 12 EC2 instances in it, each with one network interface. What happens?",
    "o": [
      "All 12 launch, because a /28 has 16 addresses",
      "Only 11 can get addresses, because AWS reserves 5 addresses in every subnet",
      "All 12 launch, because only the network and broadcast addresses are reserved, leaving 14",
      "The subnet cannot be created, because the smallest subnet AWS allows is /24"
    ],
    "a": [
      1
    ],
    "e": "A /28 holds 16 addresses, and AWS reserves the first four and the last one in every subnet: the network address, the VPC router, DNS, one for future use, and broadcast. That leaves 11, so the 12th launch fails for lack of a free address. AWS allows subnets from /16 down to /28.",
    "w": [
      "A /28 has 16 addresses, but AWS reserves 5 of them, so only 11 can be assigned.",
      "",
      "A typical network loses only the network and broadcast addresses, but AWS reserves 3 more, so 11 remain, not 14.",
      "AWS allows IPv4 subnets from /16 down to /28, so a /28 is valid, just small."
    ],
    "s": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html",
    "from": [
      "aws-support-prep:core-26"
    ]
  },
  {
    "id": "core-27",
    "t": "aws-core",
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A new EC2 web server has a public IPv4 address, and its security group allows HTTPS from 0.0.0.0/0. Browsers time out. The subnet's route table has only the `local` route. What fixes it?",
    "o": [
      "Add a route for 0.0.0.0/0 to the VPC's internet gateway",
      "Add a route for 0.0.0.0/0 to a NAT gateway",
      "Associate an Elastic IP address with the instance",
      "Add an outbound security group rule for the ephemeral ports"
    ],
    "a": [
      0
    ],
    "e": "A subnet is public only when its route table sends internet traffic, 0.0.0.0/0, to an internet gateway attached to the VPC. With only the `local` route, traffic between the server and the internet has no path, so clients time out. The public IP address and the security group rule are also required, and are already in place.",
    "w": [
      "",
      "A NAT gateway carries only connections the instance starts; clients on the internet cannot reach a server through it.",
      "The instance already has a public IPv4 address; an Elastic IP address would only make it a fixed one.",
      "Security groups are stateful, so replies are already allowed; the missing piece is the route."
    ],
    "s": "https://docs.aws.amazon.com/vpc/latest/userguide/configure-subnets.html",
    "from": [
      "aws-support-prep:core-27"
    ]
  },
  {
    "id": "core-05",
    "t": "aws-core",
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "An EC2 instance in a private subnet must download patches from the internet. It must not accept inbound connections from the internet. What do you add?",
    "o": [
      "A route from the private subnet to the internet gateway",
      "A NAT gateway in a public subnet, and a route from the private subnet to it",
      "A zonal NAT gateway in the private subnet itself, and a route to it",
      "An outbound security group rule that allows HTTPS"
    ],
    "a": [
      1
    ],
    "e": "A NAT gateway lets instances in a private subnet start connections to the internet, while connections started from the internet cannot reach them. A zonal public NAT gateway sits in a public subnet, and the private subnet routes 0.0.0.0/0 to it. A regional NAT gateway needs no public subnet at all.",
    "w": [
      "That makes the subnet public: the instance would need a public IP address and could then accept connections from the internet.",
      "",
      "For internet access, a zonal NAT gateway must sit in a public subnet that routes to the internet gateway; otherwise it has no way out.",
      "New security groups already allow all outbound traffic; without a route to a NAT gateway the packets still have nowhere to go."
    ],
    "s": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html",
    "from": [
      "aws-support-prep:core-05"
    ]
  },
  {
    "id": "core-06",
    "t": "aws-core",
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "VPC A is peered with VPC B, and VPC B is peered with VPC C. Can instances in A reach C through B?",
    "o": [
      "Yes, because the route tables in B can forward traffic between A and C over both connections",
      "No, peering is not transitive, so B does not pass the traffic on",
      "Yes, once the security groups in C allow inbound traffic from the CIDR block of A",
      "Yes, as long as all three VPCs are in the same Region and their CIDR blocks do not overlap"
    ],
    "a": [
      1
    ],
    "e": "VPC peering is not transitive: a peering connection carries traffic only between its own two VPCs, so B cannot forward A's traffic to C. Peer A and C directly, or attach the VPCs to a transit gateway, a hub that routes between all its attachments.",
    "w": [
      "A peering connection only carries traffic between its two VPCs, so routes in B cannot pass A's traffic on to C.",
      "",
      "Security group rules only filter traffic that has a path; without a peering connection between A and C, there is none.",
      "Peering works the same within a Region and across Regions, and it is never transitive."
    ],
    "s": "https://docs.aws.amazon.com/vpc/latest/peering/vpc-peering-basics.html",
    "from": [
      "aws-support-prep:core-06"
    ]
  },
  {
    "id": "core-38",
    "t": "aws-core",
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A web server on EC2 should answer HTTPS on port 443. From the office, `curl` to its public address waits and then fails with \"Connection timed out\". From another instance in the same subnet, `curl` to its private address fails at once with \"Connection refused\". What do these results show?",
    "o": [
      "Two problems: nothing listens on port 443, and something on the office's path, such as the security group, drops its packets",
      "One problem: the web server process is down, and the office sees a timeout only because it is farther away",
      "One problem: the security group blocks port 443, and fixing that rule will make both clients work",
      "One problem: the subnet has no route to the internet gateway, which also causes the refusal inside the subnet"
    ],
    "a": [
      0
    ],
    "e": "\"Connection refused\" from inside the subnet means the packets reached the server, which answered with a reset because nothing listens on that address and port. \"Connection timed out\" from the office means no answer came back: security groups, network ACLs and missing routes drop packets silently. Fix both the service and the office's path.",
    "w": [
      "",
      "A stopped service makes the server refuse every connection that reaches it; distance does not turn a refusal into a timeout.",
      "Security groups never send refusals, so the instant refusal inside the subnet means the packets arrived and nothing was listening.",
      "Traffic inside the VPC uses the local route, and a missing route causes a timeout, never a refusal."
    ],
    "s": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/TroubleshootingInstancesConnecting.html#TroubleshootingInstancesConnectionTimeout",
    "from": [
      "aws-support-prep:core-38"
    ]
  },
  {
    "id": "core-07",
    "t": "aws-core",
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "An IAM user has an identity policy that allows `s3:GetObject` on a bucket. The bucket policy has an explicit Deny for that user. What is the result?",
    "o": [
      "Allowed, because in the same account an allow in either policy is enough",
      "Denied, because an explicit deny overrides any allow",
      "Denied by implicit deny, because the bucket policy has no Allow statement for the user",
      "Allowed, because the identity policy is evaluated after the bucket policy"
    ],
    "a": [
      1
    ],
    "e": "AWS evaluates all applicable policies together, and an explicit deny in any of them overrides every allow. More allows cannot fix it; the deny must be removed or narrowed. An implicit deny is different: no policy allowed the request, so adding an allow fixes it.",
    "w": [
      "An allow in either policy is enough in the same account only when nothing denies; here the bucket policy explicitly denies.",
      "",
      "An implicit deny means no policy allowed the request; here the identity policy allows, and the bucket policy explicitly denies.",
      "Policy order does not matter: AWS evaluates every applicable policy together, and any explicit deny wins."
    ],
    "s": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html",
    "from": [
      "aws-support-prep:core-07"
    ]
  },
  {
    "id": "core-35",
    "t": "aws-core",
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A new IAM role for a batch job gets `AccessDenied` on `s3:PutObject` to a bucket in the same account. The message ends \"because no identity-based policy allows the s3:PutObject action\". What fixes it?",
    "o": [
      "Allow `s3:PutObject` on the bucket's objects in the role's permissions policy",
      "Find the explicit Deny for `s3:PutObject` that names the role, and remove it from the bucket policy",
      "Turn off S3 Block Public Access for the bucket and its objects",
      "Allow `s3:PutObject` on the bucket's objects in the trust policy of the batch job's role"
    ],
    "a": [
      0
    ],
    "e": "The message describes an implicit deny: no identity-based policy allows the action, and AWS denies anything not allowed. Adding an allow fixes an implicit deny. An explicit deny would say \"with an explicit deny in\" a named policy, and only changing that deny would fix it.",
    "w": [
      "",
      "An explicit deny would say \"with an explicit deny in\" a policy; this message says no policy allows it, an implicit deny.",
      "Block Public Access limits public access and never grants anything; the message says the role's policies lack an allow.",
      "A trust policy only says who may assume the role; what the role may do comes from its permissions policies."
    ],
    "s": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/troubleshoot-403-errors.html",
    "from": [
      "aws-support-prep:core-35"
    ]
  },
  {
    "id": "core-08",
    "t": "aws-core",
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A customer gets 403 Access Denied on `GetObject`. The bucket policy and the IAM policy both allow it. The object is encrypted with a customer managed KMS key. What should you check next?",
    "o": [
      "Whether the caller has `kms:Decrypt` on that key",
      "Whether S3 Block Public Access is turned on for the bucket",
      "Whether the object is in an archive storage class such as S3 Glacier Deep Archive",
      "Whether the caller has `s3:ListBucket` on the bucket"
    ],
    "a": [
      0
    ],
    "e": "Reading an SSE-KMS object needs permission to use the KMS key as well as permission in S3, so check `kms:Decrypt` for the caller in the key policy and the IAM policy. Other common causes of 403 are an explicit deny, an SCP and a VPC endpoint policy.",
    "w": [
      "",
      "Block Public Access only stops access granted to the public; a named IAM caller allowed by both policies is not affected.",
      "An archived object must be restored first, but S3 then reports `InvalidObjectState`, not `AccessDenied`.",
      "Without `s3:ListBucket`, S3 returns 403 instead of 404 for a missing key; it does not block reading an object that exists."
    ],
    "s": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html",
    "from": [
      "aws-support-prep:core-08"
    ]
  },
  {
    "id": "core-09",
    "t": "aws-core",
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "An EC2 instance fails the system status check. The instance status check passes. What does this point to, and what is the usual fix for an EBS-backed instance?",
    "o": [
      "A problem in the guest operating system. Reboot the instance or fix its configuration",
      "A problem with the underlying AWS host or network. Stop and start the instance to move it to a new host",
      "A problem with the AWS host. Reboot the instance so it moves to a new host",
      "An attached EBS volume that cannot complete I/O. Replace the volume"
    ],
    "a": [
      1
    ],
    "e": "A system status check tests the AWS systems under the instance: host hardware, power and network. For an EBS-backed instance, a stop and start in most cases moves it to a new host, while a reboot keeps it on the same one. A failed instance status check would point to the guest operating system instead.",
    "w": [
      "That is what a failed instance status check means; here the instance status check passes and only the system status check fails.",
      "",
      "A reboot keeps the instance on the same host computer; only a stop and start usually moves an EBS-backed instance.",
      "That is the separate attached EBS status check; a failed system status check points to the host, its power or its network."
    ],
    "s": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/monitoring-system-instance-status-check.html",
    "from": [
      "aws-support-prep:core-09"
    ]
  },
  {
    "id": "core-28",
    "t": "aws-core",
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A customer stopped and started an EC2 instance to move it off a failing host. Afterwards, the files in `/data` are gone, but the root EBS volume is intact. What happened, and how could they have kept the files?",
    "o": [
      "`/data` was on an instance store volume, which is erased on stop. Keep such data on EBS, or copy it to S3 before stopping",
      "`/data` was on an EBS data volume, which is erased on stop. Take a snapshot before stopping",
      "`/data` was on an instance store volume. A reboot would have kept the files and also moved the instance to a new host",
      "A stop and start rebuilds the instance from its AMI, which has no `/data` files. Bake the files into the AMI"
    ],
    "a": [
      0
    ],
    "e": "Instance store is temporary disk on the host. Its data survives a reboot but is erased when the instance stops, hibernates or terminates, while EBS volumes keep their data. A stop and start usually moves the instance to a new host, so anything on instance store must be copied to EBS or S3 first.",
    "w": [
      "",
      "EBS volumes keep their data through a stop and start; only instance store volumes are erased.",
      "A reboot keeps instance store data, but the instance stays on the same host, so it would not leave the failing hardware.",
      "A stop and start keeps the same root and data volumes; it does not rebuild the instance from its AMI."
    ],
    "s": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-store-lifetime.html",
    "from": [
      "aws-support-prep:core-28"
    ]
  },
  {
    "id": "core-33",
    "t": "aws-core",
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "A database server on EC2 uses one 100 GiB gp2 volume. It is fast each morning but slow every afternoon, with high I/O wait. In the slow period the volume's IOPS stay flat near 300, and its `BurstBalance` metric is 0. What is happening, and what is a fix?",
    "o": [
      "The volume has spent its burst credits. Change its type to gp3",
      "The instance's CPU is overloaded in the afternoon. Move to a larger instance type",
      "The volume is starting to fail. Restore the last snapshot to a new volume",
      "The account has reached its EBS quota for gp2 storage. Request a quota increase"
    ],
    "a": [
      0
    ],
    "e": "gp2 performance grows with size, 3 IOPS per GiB, so this volume's baseline is 300 IOPS. Small gp2 volumes burst to 3,000 IOPS by spending I/O credits, and `BurstBalance` shows the percentage left; at 0 the volume falls back to its baseline. gp3 gives 3,000 IOPS at any size with no credits, and the type can be changed while the volume stays attached.",
    "w": [
      "",
      "High I/O wait means the CPU sits idle waiting for the disk; the flat 300 IOPS and empty `BurstBalance` point to the volume.",
      "A failing volume would show errors or impaired status checks; a steady 300 IOPS with no credits left is exactly the gp2 baseline.",
      "Quotas limit how many volumes or how much storage an account creates; they do not slow one volume every afternoon."
    ],
    "s": "https://docs.aws.amazon.com/ebs/latest/userguide/general-purpose.html",
    "from": [
      "aws-support-prep:core-33"
    ]
  },
  {
    "id": "core-11",
    "t": "aws-core",
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "An Application Load Balancer returns HTTP 503 to every request. Which cause fits best?",
    "o": [
      "The target group has no registered targets, or all of them are in the `unused` state",
      "Every registered target is failing its health checks",
      "The targets take longer than the idle timeout to respond",
      "The targets close connections while the load balancer waits for a response"
    ],
    "a": [
      0
    ],
    "e": "An ALB returns 503 when the target group has no registered targets or all of them are `unused`, for example stopped or in an Availability Zone the load balancer does not use. Compare 502, a broken answer or a cut connection from a target, and 504, no answer in time.",
    "w": [
      "",
      "When every target is unhealthy, the ALB fails open and sends requests to all of them anyway, so unhealthy targets alone do not cause 503.",
      "A target that does not answer before the idle timeout gives 504 Gateway Timeout, not 503.",
      "A target that cuts the connection while a request is outstanding gives 502 Bad Gateway, not 503."
    ],
    "s": "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-troubleshooting.html",
    "from": [
      "aws-support-prep:core-11"
    ]
  },
  {
    "id": "core-12",
    "t": "aws-core",
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "An Application Load Balancer returns HTTP 504 for one slow API call. The default settings are in place. What is the likely cause?",
    "o": [
      "The target did not respond within the 60-second idle timeout",
      "The target closed the connection before sending a response",
      "The target group has no registered targets",
      "The load balancer's security group blocks the client"
    ],
    "a": [
      0
    ],
    "e": "504 Gateway Timeout from an ALB means no response came in time: the target did not answer within the idle timeout, 60 seconds by default, or the load balancer could not open a connection within 10 seconds, or a network ACL blocked the replies on the ephemeral ports. Fix the slow call, or raise the idle timeout if the work is meant to take long.",
    "w": [
      "",
      "A target that closes the connection, for example because its keep-alive timeout is shorter than the idle timeout, gives 502, not 504.",
      "No registered targets gives 503 for every request, not a 504 on one slow call.",
      "A blocked client never reaches the load balancer, so it sees a connection timeout rather than any HTTP status code."
    ],
    "s": "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-troubleshooting.html",
    "from": [
      "aws-support-prep:core-12"
    ]
  },
  {
    "id": "core-36",
    "t": "aws-core",
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "An Application Load Balancer with the default 60-second idle timeout sits in front of a Node.js app. Users get a few random HTTP 502 errors each hour, mostly after quiet periods. The app's keep-alive timeout is 5 seconds. What is the likely cause and fix?",
    "o": [
      "The app closes idle connections too early. Raise its keep-alive timeout above 60 seconds",
      "Some requests take longer than the 60-second idle timeout. Raise the idle timeout of the load balancer",
      "Some targets fail their health checks for a short time. Lower the unhealthy threshold of the target group",
      "The target group has no registered targets for short periods. Register more targets in each Availability Zone"
    ],
    "a": [
      0
    ],
    "e": "An ALB reuses idle connections to its targets, so if the app closes one first, the load balancer can send a request on it as it closes, and the client gets 502 Bad Gateway. AWS recommends an application idle timeout longer than the load balancer's, so the load balancer is the side that closes idle connections. A slow response would give 504 instead.",
    "w": [
      "",
      "A response slower than the idle timeout gives 504 Gateway Timeout, not 502, and these errors follow quiet periods, not slow calls.",
      "Unhealthy targets stop getting requests; random 502 errors after idle periods come from connections the app closed.",
      "No registered targets gives 503 for every request, not a few random 502 errors."
    ],
    "s": "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-load-balancer-attributes.html#connection-idle-timeout",
    "from": [
      "aws-support-prep:core-36"
    ]
  },
  {
    "id": "core-37",
    "t": "aws-core",
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A team moved their app from port 80 to port 8080 and updated the target group. Now every target is unhealthy with reason `Target.Timeout`, yet `curl localhost:8080` on each instance works. What is the likely cause?",
    "o": [
      "The instances' security group does not allow port 8080",
      "The health check path on port 8080 now returns 404 instead of 200",
      "The target group has had no registered targets since the change",
      "The listener of the load balancer still uses port 80, not 8080"
    ],
    "a": [
      0
    ],
    "e": "`Target.Timeout` means the health check got no answer in time. The app answers locally, so the checks are most likely dropped on the way by the instances' security group or the subnet's network ACL: allow port 8080 from the load balancer's security group. A wrong path would give `Target.ResponseCodeMismatch` instead.",
    "w": [
      "",
      "A path that returns 404 gives `Target.ResponseCodeMismatch`, because the target answered with the wrong code; a timeout means no answer came in time.",
      "With no registered targets nothing is marked unhealthy, and the load balancer returns 503 for every request.",
      "The listener port is where clients connect; it can stay 80 while the target group sends requests and health checks to 8080."
    ],
    "s": "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-troubleshooting.html#target-not-inservice",
    "from": [
      "aws-support-prep:core-37"
    ]
  },
  {
    "id": "core-29",
    "t": "aws-core",
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "A customer deleted 200 objects from an S3 bucket by mistake. Versioning was never enabled. They say S3 is designed for 99.999999999% durability, so AWS must be able to bring the objects back. What do you tell them?",
    "o": [
      "Without a backup the objects are gone. Durability covers hardware failure, not your own deletes",
      "AWS Support can restore the objects from the redundant copies that give S3 its durability",
      "You can enable versioning on the bucket now. Then remove the delete markers to bring the 200 objects back",
      "You can restore the objects from S3 Glacier, where S3 keeps deleted data for 30 days"
    ],
    "a": [
      0
    ],
    "e": "S3 durability comes from redundant copies on multiple devices, which protect against hardware failure, not against a valid delete request. In an unversioned bucket, a delete removes the object permanently. With versioning on, a simple delete only adds a delete marker, which can be removed to bring the object back.",
    "w": [
      "",
      "In an unversioned bucket, S3 deletes the object permanently, redundant copies included; there is nothing left to restore.",
      "Delete markers exist only for deletes made while versioning is on; enabling it now protects future deletes, not these.",
      "S3 does not move deleted objects to Glacier; the archive storage classes hold only objects that were stored or transitioned there."
    ],
    "s": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/DeletingObjects.html",
    "from": [
      "aws-support-prep:core-29"
    ]
  },
  {
    "id": "core-30",
    "t": "aws-core",
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A team uploads a new `index.html` to the S3 bucket behind their CloudFront distribution. A direct S3 request returns the new file, but `curl` through CloudFront still returns the old one. What explains this, and what is the fix?",
    "o": [
      "CloudFront serves its cached copy until it expires. Create an invalidation for `/index.html`",
      "S3 is eventually consistent after an overwrite. Wait until every S3 copy has the new version",
      "Users' browsers have cached the old page. Ask them to clear their browser cache",
      "S3 Versioning is on, so CloudFront keeps getting the first version of `index.html`. Turn versioning off"
    ],
    "a": [
      0
    ],
    "e": "CloudFront keeps a file at each edge location until its cache duration ends, then asks the origin again. S3 itself is strongly consistent, as the direct request shows. To update sooner, create an invalidation, or give changed files new names, the versioned file names AWS recommends for files that change often.",
    "w": [
      "",
      "S3 gives strong read-after-write consistency, and the direct S3 request already returns the new file.",
      "A browser cache cannot explain `curl` getting the old file too; the stale copy is in CloudFront's edge cache.",
      "A request without a version ID always gets the current version, so versioning does not make anyone see old content."
    ],
    "s": "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Invalidation.html",
    "from": [
      "aws-support-prep:core-30"
    ]
  },
  {
    "id": "core-22",
    "t": "aws-core",
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "CloudFront returns HTTP 502 for a custom origin. Which cause is common?",
    "o": [
      "CloudFront cannot complete the TLS handshake with the origin",
      "The origin takes longer to respond than the CloudFront origin response timeout",
      "Browsers do not trust the certificate that the distribution presents to them",
      "The requested object is not yet in the edge cache, so there is nothing to return"
    ],
    "a": [
      0
    ],
    "e": "CloudFront returns 502 when it cannot connect to the origin, often because of a TLS problem: a certificate that does not match the origin domain name, an expired or self-signed certificate, or unsupported protocols or ciphers. 504 instead means the origin did not answer in time, for example a slow application.",
    "w": [
      "",
      "An origin that answers too slowly makes CloudFront return 504 Gateway Timeout, not 502.",
      "A viewer-side certificate problem gives a browser warning before any HTTP response; a 502 comes from CloudFront's connection to the origin.",
      "A cache miss is normal: CloudFront then fetches the object from the origin, and only a problem with that request turns it into an error."
    ],
    "s": "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/http-502-bad-gateway.html",
    "from": [
      "aws-support-prep:core-22"
    ]
  },
  {
    "id": "core-31",
    "t": "aws-core",
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "A Lambda function transcodes uploaded videos. Some videos need about 2 hours of processing even with the most memory, and the function's timeout is already at its maximum. What should the customer do?",
    "o": [
      "Run the transcoding as an Amazon ECS task or an AWS Batch job",
      "Request a Service Quotas increase that raises the function timeout to 3 hours",
      "Retry the timed-out invocations with exponential backoff",
      "Request a higher Lambda concurrency quota for the account"
    ],
    "a": [
      0
    ],
    "e": "Lambda caps how long a single invocation can run, and that cap cannot be raised by a quota request. Work that runs longer belongs on a service without that cap, such as a container task on Amazon ECS or an AWS Batch job; Step Functions can start it and wait for it to finish. Lambda MicroVMs, a separate kind of Lambda compute since July 2026, run for up to 8 hours (as of December 2026), so they are another way out for work this long.",
    "w": [
      "",
      "The function timeout maximum is a fixed limit, not an adjustable quota, so Service Quotas cannot raise it.",
      "Each retry starts the 2-hour job again and hits the same timeout, so backoff only repeats the failure.",
      "Concurrency sets how many invocations run at once; it does not let a single invocation run longer."
    ],
    "s": "https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html",
    "from": [
      "aws-support-prep:core-31"
    ]
  },
  {
    "id": "core-16",
    "t": "aws-core",
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A Lambda function attached to a VPC times out when it calls a public API. The same code works outside the VPC. What is the likely cause?",
    "o": [
      "The function is attached to private subnets rather than public subnets",
      "The function's subnets have no route to the internet through a NAT gateway",
      "The function's security group has no inbound rule for the API's replies",
      "The VPC has no VPC endpoint for the public API"
    ],
    "a": [
      1
    ],
    "e": "A Lambda function attached to a VPC reaches only what the VPC can reach. To call the internet it needs private subnets whose route tables send 0.0.0.0/0 to a NAT gateway; attaching it to a public subnet does not give it internet access. AWS services can also be reached through VPC endpoints.",
    "w": [
      "Private subnets are correct for a Lambda function; connecting it to a public subnet does not give it internet access.",
      "",
      "Security groups are stateful, so replies to the function's own outbound calls are allowed without any inbound rule.",
      "VPC endpoints connect privately to AWS services, not to arbitrary sites on the internet; a public API needs a NAT gateway route."
    ],
    "s": "https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc-internet.html",
    "from": [
      "aws-support-prep:core-16"
    ]
  },
  {
    "id": "core-32",
    "t": "aws-core",
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "Overnight, an inbound rule disappeared from a production security group. The customer wants to know who removed it and when. Where do you look first?",
    "o": [
      "CloudTrail event history, filtered for `RevokeSecurityGroupIngress`",
      "VPC Flow Logs for the instances, looking for rejected traffic",
      "CloudWatch metrics for the instances",
      "Reachability Analyzer, run between a client and the instance"
    ],
    "a": [
      0
    ],
    "e": "CloudTrail records API calls: who made each one, when, and from which IP address. Its event history shows the last 90 days of management events in each Region with no setup, and removing an inbound rule is the `RevokeSecurityGroupIngress` call. The other tools show traffic or current settings, not who made a change.",
    "w": [
      "",
      "Flow Logs record which traffic was accepted or rejected, so they show the effect of the change but not who made it.",
      "CloudWatch metrics measure behavior such as CPU use and network bytes; they do not record API calls or who made them.",
      "Reachability Analyzer names the setting that blocks a path now; it does not record past changes or who made them."
    ],
    "s": "https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events.html",
    "from": [
      "aws-support-prep:core-32"
    ]
  },
  {
    "id": "core-18",
    "t": "aws-core",
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "Under the AWS shared responsibility model, which task belongs to the customer for an EC2 instance?",
    "o": [
      "Physical security of the data center",
      "Patching the guest operating system",
      "Maintaining the hypervisor",
      "Replacing failed host hardware"
    ],
    "a": [
      1
    ],
    "e": "AWS is responsible for security of the cloud: facilities, hardware, and the virtualization layer. The customer is responsible for security in the cloud: guest operating system, applications, data, and access configuration.",
    "w": [
      "Data centers and their physical security belong to AWS: that is security of the cloud.",
      "",
      "The hypervisor is the virtualization layer, which AWS runs and patches.",
      "Host hardware belongs to AWS; a failed host shows up as a failed system status check that AWS repairs."
    ],
    "s": "https://aws.amazon.com/compliance/shared-responsibility-model/",
    "from": [
      "aws-support-prep:core-18"
    ]
  },
  {
    "id": "core-20",
    "t": "aws-core",
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "RTO is 4 hours and RPO is 15 minutes. What does the RPO mean?",
    "o": [
      "The service must be back within 15 minutes of the failure",
      "At most the last 15 minutes of data may be lost",
      "Backups are kept for at least 15 minutes",
      "Failover tests run at least every 15 minutes"
    ],
    "a": [
      1
    ],
    "e": "Recovery point objective is the maximum acceptable data loss, measured in time back from the failure. Recovery time objective is the maximum acceptable time to restore service.",
    "w": [
      "That is the recovery time objective, how soon service must return; here the RTO is 4 hours.",
      "",
      "Backup retention is a separate setting; RPO says how old the last usable copy of the data may be.",
      "Test frequency is not an objective; RPO limits data loss, measured in time back from the failure."
    ],
    "s": "https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/business-continuity-plan-bcp.html",
    "from": [
      "aws-support-prep:core-20"
    ]
  },
  {
    "id": "core-34",
    "t": "aws-core",
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "A retailer's site must keep taking orders right after its primary Region fails, even if at reduced capacity at first. The company cannot pay to run a full second copy of production all the time. Which disaster recovery strategy fits?",
    "o": [
      "Warm standby",
      "Pilot light",
      "Multi-site active/active",
      "Backup and restore"
    ],
    "a": [
      0
    ],
    "e": "Warm standby runs a scaled-down but fully working copy of production in another Region, so it can serve traffic at once at reduced capacity and then scale up. Pilot light keeps data replicated and core infrastructure ready, but its servers must be switched on before it can serve requests.",
    "w": [
      "",
      "Pilot light cannot serve requests until its servers are switched on and scaled up, so orders would stop for a while.",
      "Multi-site active/active runs the full workload in several Regions all the time, the costliest strategy and the one the company cannot afford.",
      "Backup and restore rebuilds the environment from backups after the failure, so the site stays down until that finishes."
    ],
    "s": "https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html",
    "from": [
      "aws-support-prep:core-34"
    ]
  },
  {
    "id": "core-24",
    "t": "aws-core",
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "An API client receives throttling errors from an AWS service. What is the recommended client behavior?",
    "o": [
      "Retry at once in a tight loop until the call succeeds",
      "Retry with exponential backoff and jitter",
      "Fix the IAM policy, because the caller lacks permission for the call",
      "Stop sending requests until AWS raises the quota"
    ],
    "a": [
      1
    ],
    "e": "Throttling means the caller sent more requests than a rate limit allows; the request itself is valid. AWS SDKs retry throttled calls with exponential backoff and jitter: each wait is longer, with randomness so clients do not retry in step. If throttling continues, lower the request rate or request a quota increase where the quota is adjustable.",
    "w": [
      "Retrying at once adds load while the service is already limiting you, so the calls keep failing and throttling gets worse.",
      "",
      "Throttling means too many requests, not missing permission; a permission problem returns access denied and should not be retried.",
      "A quota increase can help later, but the client should back off and retry now rather than stop all work."
    ],
    "s": "https://docs.aws.amazon.com/sdkref/latest/guide/feature-retry-behavior.html",
    "from": [
      "aws-support-prep:core-24"
    ]
  }
]);
