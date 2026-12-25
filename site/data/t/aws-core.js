// Term cards, primary topic AWS core. A merged card keeps the other wording under also.
// Fields: id, term, full, topic, topics, roles, match (aliases), short, more, ex, vs, test, see, zh/py/zhTw/zhSrc (Mandarin), from.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "vpc",
    "term": "VPC",
    "full": "Virtual Private Cloud",
    "topic": "aws-core",
    "match": [
      "VPC",
      "default VPC"
    ],
    "short": "Your own private, isolated network in one AWS Region, with an IP address range you choose and subnets in its Availability Zones.",
    "more": "You control routing with route tables, traffic with security groups and network ACLs, and internet access with gateways. Each Region has a default VPC with a public subnet in every Availability Zone, so instances launched there get public IP addresses by default.",
    "ex": "A customer launches an instance in a new custom VPC and cannot reach it from the internet, though the same launch worked in the default VPC. The custom VPC has no internet gateway route, and the instance has no public IP address.",
    "test": "A VPC belongs to one Region and spans its Availability Zones; each subnet sits in exactly one zone. Separate VPCs cannot talk over private addresses until you connect them, for example with VPC peering or a transit gateway.",
    "see": [
      "subnet",
      "route-table",
      "internet-gateway",
      "availability-zone"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:vpc"
    ]
  },
  {
    "id": "internet-gateway",
    "term": "Internet gateway",
    "topic": "aws-core",
    "match": [
      "internet gateway"
    ],
    "short": "The VPC component that connects a VPC to the internet in both directions, for resources that have a public IP address.",
    "more": "Attach it to the VPC, then point a route such as 0.0.0.0/0 at it in a subnet's route table. AWS runs it as a redundant, horizontally scaled service with no bandwidth limit.",
    "ex": "A web server in a public subnet times out from the internet. It has only a private IP address. Associating an Elastic IP address fixes it, provided the security group allows the port.",
    "vs": "A NAT gateway gives private resources outbound-only internet access. The internet gateway allows connections both ways, but only for resources with a public IP address.",
    "test": "A subnet is public when its route table has a route to an internet gateway. Reaching an instance from the internet also needs a public or Elastic IP address, a security group rule, and network ACL rules both ways.",
    "see": [
      "public-subnet",
      "nat-gateway",
      "route-table",
      "elastic-ip"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:internet-gateway"
    ]
  },
  {
    "id": "nat-gateway",
    "term": "NAT gateway",
    "full": "Network address translation gateway",
    "topic": "aws-core",
    "match": [
      "NAT gateway",
      "public NAT gateway",
      "zonal public NAT gateway",
      "regional NAT gateway"
    ],
    "short": "A managed AWS service that lets resources in private subnets reach the internet without public IP addresses of their own.",
    "more": "It carries only connections started inside the VPC, never ones from the internet. A zonal public NAT gateway sits in one public subnet with an Elastic IP address, and private subnets route 0.0.0.0/0 to it. A regional NAT gateway needs no public subnet and expands across Availability Zones by itself.",
    "ex": "An instance in a private subnet cannot download patches: `dnf update` hangs. Its route table has no 0.0.0.0/0 route. Adding a NAT gateway and that route fixes it, and the instance still accepts no inbound internet connections.",
    "vs": "An internet gateway allows traffic both ways for resources with public IP addresses. A NAT gateway is outbound only, and the resources behind it keep private addresses.",
    "test": "Private subnet must reach the internet but stay unreachable from it: NAT gateway plus a route to it. Trap: a zonal public NAT gateway placed in a private subnet cannot reach the internet itself.",
    "see": [
      "nat",
      "private-subnet",
      "internet-gateway",
      "elastic-ip"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:nat-gateway"
    ]
  },
  {
    "id": "vpc-peering",
    "term": "VPC peering",
    "topic": "aws-core",
    "match": [
      "VPC peering",
      "VPC peering connection",
      "peering connection",
      "transitive routing"
    ],
    "short": "A private network link between exactly two VPCs, in the same or different accounts or Regions, so their resources talk using private IP addresses.",
    "more": "Both sides must add routes to the peering connection in their route tables, and the two address ranges must not overlap. Traffic cannot pass through a peered VPC to a third VPC, a VPN, or the peer's internet or NAT gateway.",
    "ex": "VPC A peers with B, and B peers with C. An instance in A cannot reach C. Fix: peer A with C directly, or attach all three to a transit gateway.",
    "vs": "A transit gateway is a hub that many VPCs and on-premises networks attach to, and it routes between them. Peering joins exactly two VPCs and never forwards traffic onward.",
    "test": "VPC peering is not transitive. If peering exists but traffic fails, check routes on both sides, security groups that allow the peer's range, and network ACLs.",
    "see": [
      "vpc",
      "transit-gateway",
      "route-table",
      "cidr"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:vpc-peering"
    ]
  },
  {
    "id": "transit-gateway",
    "term": "Transit gateway",
    "full": "AWS Transit Gateway",
    "topic": "aws-core",
    "match": [
      "transit gateway"
    ],
    "short": "A Regional network hub that connects many VPCs and on-premises networks, so each network attaches once instead of peering with every other.",
    "more": "VPCs, VPN connections and Direct Connect gateways (for dedicated private lines into AWS) attach to it. The transit gateway's route tables decide which attachments can reach which.",
    "ex": "A company with 30 VPCs would need 435 peering connections for a full mesh. With a transit gateway it needs 30 attachments, and each new VPC adds one more.",
    "vs": "VPC peering joins exactly two VPCs and is not transitive. A transit gateway routes between all its attachments, and charges per attachment and per GB processed.",
    "test": "Many VPCs, or A must reach C through a hub: transit gateway. Exactly two VPCs with no overlapping ranges: VPC peering is simpler and cheaper.",
    "see": [
      "vpc-peering",
      "vpc",
      "route-table"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:transit-gateway"
    ]
  },
  {
    "id": "vpc-flow-logs",
    "term": "VPC Flow Logs",
    "topic": "aws-core",
    "match": [
      "VPC Flow Logs",
      "flow log",
      "Flow Logs"
    ],
    "short": "A VPC feature that records a summary of the IP traffic to and from network interfaces: addresses, ports, protocol, and whether each flow was accepted or rejected.",
    "more": "Records go to CloudWatch Logs, S3 or Data Firehose, and collecting them does not slow traffic.",
    "ex": "Connections to port 443 time out. The flow log shows the client's packets with action `REJECT`, so a security group or network ACL drops them.",
    "vs": "CloudTrail records API calls, such as who changed a security group. Flow Logs record traffic and whether it was allowed, but not who changed anything.",
    "test": "Proof that packets arrive but are dropped: `REJECT` records in the flow log. Flow logs never show packet contents.",
    "see": [
      "security-group",
      "network-acl",
      "cloudtrail",
      "reachability-analyzer"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:vpc-flow-logs"
    ]
  },
  {
    "id": "reachability-analyzer",
    "term": "Reachability Analyzer",
    "full": "Amazon VPC",
    "topic": "aws-core",
    "match": [
      "Reachability Analyzer"
    ],
    "short": "A VPC tool that checks the network configuration between a source and a destination, such as two instances, and reports whether traffic could get through.",
    "more": "It sends no packets. If the path is open it shows each hop; if not, it names the blocking component, such as a security group or route table.",
    "ex": "An app server cannot reach its database. Reachability Analyzer names the database's security group: no inbound rule allows port 5432 from the app server.",
    "vs": "VPC Flow Logs record real traffic after it happens. Reachability Analyzer checks configuration and needs no traffic at all.",
    "test": "Which setting blocks A from reaching B: Reachability Analyzer names it. What traffic arrived or was rejected: VPC Flow Logs. Who changed a setting: CloudTrail.",
    "see": [
      "vpc-flow-logs",
      "security-group",
      "route-table",
      "network-acl"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:reachability-analyzer"
    ]
  },
  {
    "id": "loopback-address",
    "term": "Loopback address",
    "topic": "aws-core",
    "match": [
      "loopback address",
      "loopback interface",
      "localhost",
      "127.0.0.1"
    ],
    "short": "The address a computer uses to reach itself, `127.0.0.1`, also called `localhost`; traffic to it never leaves the machine.",
    "more": "A server listening only on `127.0.0.1` refuses connections from other machines; `0.0.0.0` means every address the machine has.",
    "ex": "`curl localhost:8080` works on the instance, but other hosts get `Connection refused`. `ss -tlnp` shows the app listening on `127.0.0.1:8080`; making it listen on `0.0.0.0:8080` fixes it.",
    "vs": "A private IP address such as `10.0.1.15` is reachable from other hosts in the VPC; the loopback address only from the machine itself.",
    "test": "Works on the server with `localhost` but refused from outside: check which address the service listens on. Local tests skip security groups and network ACLs.",
    "see": [
      "connection-refused",
      "ss",
      "port",
      "private-ip-range"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:loopback-address"
    ]
  },
  {
    "id": "iam",
    "term": "IAM",
    "full": "AWS Identity and Access Management",
    "topic": "aws-core",
    "match": [
      "IAM"
    ],
    "short": "The AWS service that controls who can sign in and what each identity may do, using users, roles and JSON policies.",
    "more": "Every AWS API request is signed and then checked against all policies that apply: identity policies, resource policies such as bucket policies, and organization SCPs. IAM is global, not tied to one Region.",
    "ex": "A script fails with `AccessDenied`. The message names the action, for example `s3:PutObject`, and the reason, such as no identity-based policy allowing it, or an explicit deny in a service control policy.",
    "vs": "IAM policies are not the only gate. KMS key policies, bucket policies and SCPs take part in the same decision, so an IAM allow alone is not always enough.",
    "test": "Evaluation: an explicit deny anywhere wins; otherwise some policy must explicitly allow; with no allow, the answer is deny. Across accounts, both sides must allow.",
    "see": [
      "iam-role",
      "iam-policy",
      "explicit-deny",
      "scp"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:iam"
    ]
  },
  {
    "id": "iam-role",
    "term": "IAM role",
    "topic": "aws-core",
    "match": [
      "IAM role"
    ],
    "short": "An IAM identity with permissions but no password or long-term keys; a user, service or application assumes it and receives temporary credentials.",
    "more": "A role has a trust policy, which says who may assume it, and permissions policies, which say what it may do. EC2 instances, Lambda functions and SageMaker jobs use roles, so no access keys live in the code.",
    "ex": "An application on EC2 gets `AccessDenied` writing to S3. It has no access keys; it uses the instance's role. Adding `s3:PutObject` on that bucket to the role's permissions policy fixes it.",
    "vs": "An IAM user belongs to one person or app and can hold long-term access keys. A role is assumed when needed, and its credentials expire on their own.",
    "test": "Prefer roles to access keys for workloads. If a role cannot be assumed, check its trust policy. If the role works but an action is denied, check its permissions policies, then SCPs and resource policies.",
    "see": [
      "iam",
      "iam-user",
      "iam-policy"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:iam-role"
    ]
  },
  {
    "id": "aws-sts",
    "term": "STS",
    "full": "AWS Security Token Service",
    "topic": "aws-core",
    "match": [
      "STS",
      "AWS STS",
      "Security Token Service"
    ],
    "short": "The AWS service that hands out temporary credentials. When a person or a program assumes a role, STS gives it keys that end after a set time.",
    "more": "Federated sign-in, IRSA for EKS and OIDC in a pipeline all end in a call to STS, such as `AssumeRole` or `AssumeRoleWithWebIdentity`.",
    "ex": "A pipeline gets `AccessDenied`. `aws sts get-caller-identity` shows that it runs with another role than the team expected.",
    "vs": "An IAM user's access keys work until someone deletes them. Keys from STS also need a session token, and they expire by themselves.",
    "test": "Who am I right now? `aws sts get-caller-identity` prints the account and the role, and it needs no permission.",
    "see": [
      "iam-role",
      "iam-user",
      "iam"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "learning-review-2026-12-24:sts"
    ]
  },
  {
    "id": "iam-user",
    "term": "IAM user",
    "topic": "aws-core",
    "match": [
      "IAM user"
    ],
    "short": "An identity in one AWS account for a single person or application, with long-term credentials: a console password, access keys, or both.",
    "more": "AWS recommends IAM roles and federated sign-in (through a company identity provider) for people and workloads, and IAM users only where temporary credentials cannot work, such as some third-party tools and emergency access.",
    "ex": "An IAM user's access keys leak in a public code repository. Deactivate and delete the keys, check CloudTrail for what they were used for, and move the workload to a role.",
    "vs": "An IAM role has no long-term credentials; whoever assumes it gets temporary ones. An IAM user's access keys work until someone rotates or deletes them.",
    "test": "Long-term access keys mean an IAM user; temporary credentials mean a role session. A user's permissions come from its own policies plus those of the IAM groups it belongs to.",
    "see": [
      "iam",
      "iam-role",
      "iam-policy",
      "cloudtrail"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:iam-user"
    ]
  },
  {
    "id": "iam-policy",
    "term": "IAM policy",
    "topic": "aws-core",
    "match": [
      "IAM policy",
      "IAM policies",
      "identity policy",
      "identity policies",
      "identity-based policy"
    ],
    "short": "A JSON document that allows or denies actions on resources; an identity policy attaches to a user, group or role and says what that identity may do.",
    "more": "Each statement has an Effect (Allow or Deny), an Action such as `s3:GetObject`, a Resource given as an ARN (the resource's unique AWS name), and optional Conditions. A resource-based policy, such as a bucket policy, attaches to the resource instead.",
    "ex": "A role's policy allows `dynamodb:GetItem`, so reads work, but `PutItem` returns `AccessDeniedException`. Each action must be allowed; add `dynamodb:PutItem` for that table rather than a broad `dynamodb:*`.",
    "vs": "A bucket policy is resource-based. In the same account, an allow in either the identity policy or the bucket policy is enough, unless something denies.",
    "test": "Same account: an identity policy or a resource policy may allow. Cross-account: both must allow. An explicit Deny wins in every case.",
    "see": [
      "iam",
      "bucket-policy",
      "explicit-deny",
      "permissions-boundary"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:iam-policy"
    ]
  },
  {
    "id": "explicit-deny",
    "term": "Explicit deny",
    "topic": "aws-core",
    "match": [
      "explicit deny"
    ],
    "short": "A policy statement with Effect Deny that matches the request; it overrides every allow, in any policy.",
    "more": "AWS evaluates all policies that apply to a request. A matching deny in any of them, including an SCP, a bucket policy or a VPC endpoint policy, ends the decision. If nothing denies and nothing allows, the request fails by implicit deny, the default.",
    "ex": "An IAM user's policy allows `s3:GetObject`, but the bucket policy denies that user. The request is denied. More allow statements cannot fix it; the deny must be removed or narrowed.",
    "vs": "An implicit deny means no policy allowed the request, so adding an allow fixes it. An explicit deny means a policy forbids it, so only changing that deny fixes it.",
    "test": "Explicit deny beats any allow; with no allow, the result is an implicit deny. Messages often say which, for example 'with an explicit deny in a service control policy' or 'because no identity-based policy allows' the action.",
    "see": [
      "implicit-deny",
      "iam-policy",
      "scp",
      "s3-access-denied"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:explicit-deny"
    ]
  },
  {
    "id": "implicit-deny",
    "term": "Implicit deny",
    "topic": "aws-core",
    "match": [
      "implicit deny",
      "implicitly denied"
    ],
    "short": "The default result when no applicable policy allows a request: AWS denies anything that no policy explicitly allows.",
    "ex": "A new role gets `AccessDenied` on `s3:PutObject`, and the message ends 'because no identity-based policy allows the s3:PutObject action'. Adding an allow for that action to the role's permissions policy fixes it.",
    "vs": "An implicit deny means no policy allowed the request, so adding an allow fixes it. An explicit deny means a policy forbids it, so only changing that deny fixes it.",
    "test": "Read the message: 'because no ... policy allows' is an implicit deny, fixed by an allow in that policy type. 'With an explicit deny in' a policy means that deny must change.",
    "see": [
      "explicit-deny",
      "iam-policy",
      "s3-access-denied",
      "permissions-boundary"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:implicit-deny"
    ]
  },
  {
    "id": "permissions-boundary",
    "term": "Permissions boundary",
    "full": "IAM",
    "topic": "aws-core",
    "match": [
      "permissions boundary",
      "permissions boundaries",
      "permission boundary"
    ],
    "short": "A managed policy attached to an IAM user or role that sets the most permissions its identity-based policies can grant; it grants nothing by itself.",
    "more": "An action must be allowed by both the identity-based policy and the boundary. Administrators use boundaries to let developers create roles without granting more than intended.",
    "ex": "A role with `AmazonS3FullAccess` cannot upload: its boundary allows only reads, and the error says no permissions boundary allows `s3:PutObject`.",
    "vs": "An SCP caps a whole account in AWS Organizations; a permissions boundary caps one IAM user or role. An identity policy grants permissions. Neither an SCP nor a boundary grants anything.",
    "test": "Denied although the identity policy allows the action: check the permissions boundary, then SCPs. Adding more identity allows never gets past a boundary.",
    "see": [
      "iam-policy",
      "scp",
      "implicit-deny",
      "iam-role"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:permissions-boundary"
    ]
  },
  {
    "id": "kms",
    "term": "KMS",
    "full": "AWS Key Management Service",
    "topic": "aws-core",
    "match": [
      "KMS",
      "KMS key",
      "AWS KMS"
    ],
    "short": "The AWS service that creates and controls encryption keys; services such as S3 and EBS call it to encrypt and decrypt your data.",
    "more": "Every use of a KMS key is an API call, such as `Decrypt` or `GenerateDataKey`, that the key policy and IAM must allow, and CloudTrail logs each one. KMS keys are Regional.",
    "ex": "A customer gets 403 reading an S3 object, although the S3 permissions are correct. The object uses SSE-KMS, and the caller lacks `kms:Decrypt` on the key. CloudTrail shows the denied KMS call.",
    "vs": "SSE-S3 uses keys that S3 manages, with no KMS permissions involved. SSE-KMS uses a KMS key, so callers also need KMS permissions.",
    "test": "Access denied on encrypted data while the service permissions look right: check the key policy and `kms:Decrypt` for reads, `kms:GenerateDataKey` for writes. Cross-account use needs a customer managed key.",
    "see": [
      "kms-key-policy",
      "sse-kms",
      "customer-managed-key",
      "kms-decrypt"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:kms"
    ]
  },
  {
    "id": "kms-key-policy",
    "term": "Key policy",
    "full": "AWS KMS",
    "topic": "aws-core",
    "match": [
      "key policy",
      "key policies",
      "KMS key policy",
      "KMS key policies"
    ],
    "short": "The resource policy attached to every KMS key; it is the main control over who can use and manage that key.",
    "more": "Unless the key policy allows it, IAM policies cannot grant access to the key. The default key policy lets the account's IAM policies grant access; a custom key policy can name users, roles or other accounts directly.",
    "ex": "A role in account B gets 403 reading SSE-KMS objects in account A's bucket. Account A's key policy must allow account B, and the role's own policy must allow `kms:Decrypt` on that key.",
    "vs": "An IAM policy attaches to an identity; a key policy attaches to the key. For KMS, the key policy must open the door before IAM policies count.",
    "test": "KMS denies when the key policy does not allow access, even if IAM allows `kms:*`. Cross-account use needs both the key policy and the caller's IAM policy to allow.",
    "see": [
      "kms",
      "iam-policy",
      "customer-managed-key",
      "kms-decrypt"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:kms-key-policy"
    ]
  },
  {
    "id": "customer-managed-key",
    "term": "Customer managed key",
    "full": "AWS KMS",
    "topic": "aws-core",
    "match": [
      "customer managed key",
      "customer managed KMS key"
    ],
    "short": "A KMS key that you create, own and control, including its key policy, rotation and deletion.",
    "more": "The other common kind, an AWS managed key such as `aws/s3`, is created by a service for your account. You cannot change its key policy, so only callers in the same account can use it.",
    "ex": "A partner account must read encrypted objects, and every request fails because the objects use `aws/s3`. Re-encrypting them with a customer managed key whose key policy allows the partner fixes it.",
    "vs": "AWS managed key: created by a service, fixed key policy, same account only. Customer managed key: your own key policy, can be shared across accounts, monthly fee.",
    "test": "Cross-account access to SSE-KMS data needs a customer managed key. When a 403 involves one, check its key policy and the caller's `kms:Decrypt` permission.",
    "see": [
      "kms",
      "kms-key-policy",
      "sse-kms"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:customer-managed-key"
    ]
  },
  {
    "id": "kms-decrypt",
    "term": "kms:Decrypt",
    "full": "AWS KMS permission",
    "topic": "aws-core",
    "match": [
      "kms:Decrypt"
    ],
    "short": "The IAM action that lets a caller decrypt data with a KMS key; reading an SSE-KMS object from S3 needs it as well as `s3:GetObject`.",
    "more": "Writing an SSE-KMS object needs `kms:GenerateDataKey` instead, because S3 asks KMS for a data key to encrypt the object. The key policy and the caller's IAM policies together decide whether the action is allowed.",
    "ex": "Uploads to a bucket succeed, but downloads return 403 Access Denied. The role has `kms:GenerateDataKey` but not `kms:Decrypt` on the bucket's KMS key.",
    "vs": "`s3:GetObject` lets the caller ask S3 for the object; `kms:Decrypt` lets S3 decrypt it for that caller. An SSE-KMS read needs both.",
    "test": "403 reading an SSE-KMS object while S3 permissions look right: check `kms:Decrypt` in the key policy and the IAM policy. 403 writing: check `kms:GenerateDataKey`.",
    "see": [
      "sse-kms",
      "kms-key-policy",
      "s3-getobject",
      "s3-access-denied"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:kms-decrypt"
    ]
  },
  {
    "id": "sse-kms",
    "term": "SSE-KMS",
    "full": "Server-side encryption with AWS KMS keys",
    "topic": "aws-core",
    "match": [
      "SSE-KMS"
    ],
    "short": "S3 encryption at rest in which S3 encrypts objects with a key protected by AWS KMS, so reads and writes also need KMS permissions.",
    "more": "S3 now encrypts every new object at least with SSE-S3, which needs no extra permissions. SSE-KMS adds control over the key and an audit trail in CloudTrail, at the cost of KMS permissions and request charges.",
    "ex": "After a bucket's default encryption changes to SSE-KMS, a reporting job starts failing with 403. Its role needs `kms:Decrypt` on the new key, and the key policy must allow the role.",
    "vs": "SSE-S3 uses keys that S3 owns and manages, with no KMS permissions involved. SSE-KMS uses a KMS key that you can control and audit.",
    "test": "The classic 403: S3 permissions are correct but the object is SSE-KMS. Reading needs `kms:Decrypt`; writing needs `kms:GenerateDataKey`.",
    "see": [
      "kms",
      "kms-decrypt",
      "customer-managed-key",
      "s3-access-denied"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:sse-kms"
    ]
  },
  {
    "id": "s3",
    "term": "S3",
    "full": "Amazon Simple Storage Service",
    "topic": "aws-core",
    "match": [
      "S3"
    ],
    "short": "AWS object storage: you keep files, called objects, in buckets and reach them by name over an HTTPS API, with no disks or servers to manage.",
    "more": "A bucket lives in one Region, and most storage classes keep objects across at least three Availability Zones. S3 gives strong read-after-write consistency, 11 nines of durability, and storage classes that trade price against retrieval speed.",
    "ex": "An app overwrites an object and reads it back at once; S3 returns the new version. If users still see the old one, look for a cache in front of S3, such as CloudFront.",
    "vs": "EBS is a block disk for one EC2 instance in one Availability Zone. S3 is object storage reached over the network by anyone with permission.",
    "test": "Know the S3 403 causes: missing allow, explicit deny, Block Public Access, KMS key permission, object ownership, VPC endpoint policy, SCP. A bucket policy is a resource-based policy.",
    "see": [
      "bucket-policy",
      "s3-access-denied",
      "read-after-write-consistency",
      "s3-storage-class"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:s3"
    ]
  },
  {
    "id": "bucket-policy",
    "term": "Bucket policy",
    "full": "Amazon S3",
    "topic": "aws-core",
    "match": [
      "bucket policy",
      "bucket policies"
    ],
    "short": "A resource-based JSON policy attached to an S3 bucket that allows or denies access to the bucket and its objects, including for other accounts.",
    "more": "Unlike an identity policy, it has a Principal element that names who it applies to. Bucket policies often grant cross-account access, require HTTPS, or limit access to one VPC endpoint.",
    "ex": "After a security change, uploads from one old client fail with 403. The bucket policy now denies requests where `aws:SecureTransport` is false, and that client still uses plain HTTP.",
    "vs": "An identity policy attaches to a user or role and has no Principal element. A bucket policy attaches to the bucket and names principals: accounts, users, roles or services.",
    "test": "An explicit Deny in a bucket policy beats any IAM allow. Cross-account access needs an allow in the bucket policy and in the caller's IAM policy.",
    "see": [
      "iam-policy",
      "explicit-deny",
      "s3",
      "s3-access-denied"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:bucket-policy"
    ]
  },
  {
    "id": "s3-access-denied",
    "term": "Access Denied (S3 403)",
    "topic": "aws-core",
    "match": [
      "AccessDenied",
      "S3 403"
    ],
    "short": "The HTTP 403 error, code `AccessDenied`, that S3 returns when a request is not allowed: no policy allows it, a policy denies it, or another control blocks it.",
    "more": "For requests from the same account or organization, the message names the action and the policy type, for example that no identity-based policy allows the `s3:GetObject` action. Other callers get a plain Access Denied.",
    "ex": "A customer gets `AccessDenied` on `GetObject` although both the IAM and bucket policies allow it. The object is SSE-KMS, and the role lacks `kms:Decrypt`.",
    "vs": "Without `s3:ListBucket`, S3 returns 403 even for an object that does not exist. With it, a missing object returns 404 `NoSuchKey`.",
    "test": "Check in order: explicit deny anywhere, an allow in the IAM or bucket policy, KMS key permissions, Block Public Access, object ownership, VPC endpoint policy, and SCPs. Cross-account needs allows on both sides.",
    "see": [
      "explicit-deny",
      "bucket-policy",
      "kms-decrypt",
      "s3-block-public-access"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:s3-access-denied"
    ]
  },
  {
    "id": "s3-block-public-access",
    "term": "Block Public Access",
    "full": "Amazon S3",
    "topic": "aws-core",
    "match": [
      "Block Public Access"
    ],
    "short": "S3 settings, at the account and bucket level, that override any policy or ACL that would make buckets or objects public.",
    "more": "There are four settings, all on by default for new buckets. They block new public ACLs (older per-object permission lists), ignore existing ones, and block or restrict public bucket policies.",
    "ex": "A customer adds a bucket policy allowing everyone `s3:GetObject` for a static website, and S3 rejects it with Access Denied. Block Public Access is on; they must turn off that setting or serve the site through CloudFront.",
    "vs": "A bucket policy grants or denies access. Block Public Access is a guardrail above it: when on, public grants are refused or ignored, whatever the policy says.",
    "test": "A public website bucket returns 403 to everyone: check Block Public Access first. Best practice is to keep it on and serve public content through CloudFront.",
    "see": [
      "bucket-policy",
      "s3-access-denied",
      "cloudfront"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:s3-block-public-access"
    ]
  },
  {
    "id": "s3-object-ownership",
    "term": "Object Ownership",
    "full": "Amazon S3 bucket setting",
    "topic": "aws-core",
    "match": [
      "object ownership"
    ],
    "short": "The S3 bucket setting that decides who owns uploaded objects; the default, bucket owner enforced, makes the bucket owner own everything and turns ACLs off.",
    "more": "With ACLs (per-object permission lists) enabled, an object uploaded by another account can belong to that uploader, so the bucket owner may be denied access to objects in its own bucket.",
    "ex": "A partner account uploads files to a customer's bucket that has ACLs enabled, and the customer gets 403 reading them. Switching Object Ownership to bucket owner enforced gives the customer ownership of every object.",
    "vs": "ACLs are an older per-object permission system. Object Ownership decides whether ACLs apply at all; with bucket owner enforced, only policies control access.",
    "test": "Cross-account uploads plus 403 for the bucket owner: think object ownership and ACLs. The recommended setting is bucket owner enforced, with ACLs disabled.",
    "see": [
      "s3-access-denied",
      "bucket-policy",
      "s3"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:s3-object-ownership"
    ]
  },
  {
    "id": "s3-getobject",
    "term": "s3:GetObject",
    "full": "S3 API operation and IAM action",
    "topic": "aws-core",
    "match": [
      "s3:GetObject",
      "GetObject"
    ],
    "short": "The S3 operation that downloads an object, and the IAM permission of the same name that allows it.",
    "more": "IAM actions are written service:Operation. `s3:GetObject` applies to object ARNs (Amazon Resource Names) such as `arn:aws:s3:::reports/*`, while `s3:ListBucket` applies to the bucket ARN itself.",
    "ex": "A role can list a bucket, but `GetObject` returns 403. Its policy grants `s3:GetObject` on `arn:aws:s3:::reports` instead of `arn:aws:s3:::reports/*`.",
    "vs": "`s3:ListBucket` lists object names in a bucket; `s3:GetObject` reads an object's content. Without `s3:ListBucket`, a missing object returns 403 instead of 404.",
    "test": "Match the action to the resource: object actions need the `/*` ARN. For SSE-KMS objects, `GetObject` also needs `kms:Decrypt`.",
    "see": [
      "iam-policy",
      "kms-decrypt",
      "s3-access-denied"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:s3-getobject"
    ]
  },
  {
    "id": "s3-versioning",
    "term": "S3 Versioning",
    "topic": "aws-core",
    "match": [
      "S3 versioning",
      "versioning",
      "delete marker"
    ],
    "short": "An S3 bucket setting that keeps every version of every object, so you can recover from accidental overwrites and deletes.",
    "more": "Once enabled, versioning can be suspended but never turned off. A delete adds a delete marker instead of removing data, and each version is a full object, billed as such.",
    "ex": "A customer deleted files by mistake. With versioning on, removing the delete markers or restoring an older version brings them back. With it off, the data is gone unless a backup exists.",
    "vs": "Versioning protects against overwrites and deletes within a bucket. Replication copies objects to another bucket. Neither speeds up reads or fixes permission errors.",
    "test": "Recover a deleted or overwritten object: versioning, but only if it was on before the delete. It does not cause stale reads: a plain GET always returns the current version.",
    "see": [
      "s3",
      "s3-storage-class",
      "s3-durability"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:s3-versioning"
    ]
  },
  {
    "id": "read-after-write-consistency",
    "term": "Read-after-write consistency",
    "topic": "aws-core",
    "match": [
      "strong read-after-write consistency",
      "read-after-write consistency",
      "eventually consistent",
      "eventual consistency"
    ],
    "short": "A guarantee that a read made right after a successful write returns the new data; an eventually consistent system may briefly return old data instead.",
    "more": "S3 gives strong read-after-write consistency for PUT and DELETE of objects, and for listing them, in all Regions at no extra cost. Bucket configuration changes, such as a new bucket policy, are eventually consistent and can take a moment to apply.",
    "ex": "A pipeline writes `report.csv` to S3, and the next step lists the prefix and reads the file at once. S3 lists and returns the new object; no wait or retry loop is needed.",
    "vs": "DynamoDB reads are eventually consistent by default unless the request asks for a strongly consistent read. S3 object reads are always strongly consistent.",
    "test": "Can an S3 read right after a write return stale data? No: S3 is strongly consistent for objects. Stale content through CloudFront comes from caching, not from S3.",
    "see": [
      "s3",
      "cloudfront",
      "cloudfront-invalidation",
      "dynamodb"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:read-after-write-consistency"
    ]
  },
  {
    "id": "s3-durability",
    "term": "11 nines",
    "full": "S3 durability, 99.999999999%",
    "topic": "aws-core",
    "match": [
      "11 nines",
      "99.999999999%"
    ],
    "short": "S3's durability design target, 99.999999999% of objects over a given year: the chance of S3 itself losing a stored object is tiny.",
    "more": "S3 reaches it by storing objects redundantly across at least three Availability Zones, except in the One Zone classes. Durability is about not losing data; availability, 99.99% for S3 Standard, is about being able to reach it.",
    "ex": "A customer asks whether to copy S3 data to EBS for safety. EBS is designed for lower durability than S3, so that adds little. The real gap is their own deletes, which need versioning or backups.",
    "vs": "Durability asks whether the data still exists. Availability asks whether you can read it now. An S3 outage affects availability, not durability.",
    "test": "11 nines is durability, not availability. S3 Standard is designed for 99.99% availability. Durability does not protect against a customer's own deletes.",
    "see": [
      "s3",
      "s3-storage-class",
      "s3-versioning",
      "availability-zone"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:s3-durability"
    ]
  },
  {
    "id": "s3-storage-class",
    "term": "S3 storage class",
    "topic": "aws-core",
    "match": [
      "storage class",
      "S3 Standard",
      "S3 Glacier"
    ],
    "short": "The S3 tier an object is stored in; each class trades storage price against retrieval cost, retrieval speed, and how many Availability Zones hold the data.",
    "more": "S3 Standard is the default for frequently used data. Standard-IA and One Zone-IA cost less for infrequent access, Intelligent-Tiering moves objects automatically, and the S3 Glacier classes suit archives. Glacier Flexible Retrieval and Deep Archive objects must be restored before reading.",
    "ex": "Reading an archived log fails with `InvalidObjectState`. The object is in S3 Glacier Deep Archive and must be restored first, which can take hours.",
    "vs": "Storage class affects cost and retrieval, not consistency: every class is strongly consistent. One Zone-IA keeps data in a single Availability Zone, so it is lost if that zone is destroyed.",
    "test": "Storage class never changes consistency. Archive classes trade cheap storage for slow, paid retrieval. Moving data to S3 Glacier makes it cheaper, not faster.",
    "see": [
      "s3",
      "s3-durability",
      "availability-zone"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:s3-storage-class"
    ]
  },
  {
    "id": "ec2",
    "term": "EC2",
    "full": "Amazon Elastic Compute Cloud",
    "topic": "aws-core",
    "match": [
      "EC2"
    ],
    "short": "AWS virtual servers, called instances, that run an operating system you choose on AWS hardware in one Availability Zone.",
    "more": "You pick an instance type for CPU and memory, an AMI (machine image) for the operating system, storage such as EBS volumes, and a subnet and security groups for the network. You manage the guest operating system yourself.",
    "ex": "A customer cannot SSH to a new instance. Check that it is running and passes status checks, has a public IP and a route to an internet gateway, and that its security group allows TCP 22 from their address.",
    "vs": "Lambda runs your code without servers to manage, billed per request and duration. EC2 gives you a whole server that you patch and keep running.",
    "test": "On EC2 the customer owns the guest operating system: patches, its firewall, applications. AWS owns the host and hypervisor. A failed system status check is AWS's side; a failed instance status check is the customer's.",
    "see": [
      "status-check",
      "ebs",
      "shared-responsibility",
      "ssh"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:ec2"
    ]
  },
  {
    "id": "status-check",
    "term": "Status check",
    "full": "Amazon EC2",
    "topic": "aws-core",
    "match": [
      "status check"
    ],
    "short": "An automatic test that EC2 runs every minute on each instance, reporting OK or impaired, to catch host, network and operating system problems.",
    "more": "AWS lists five types. Three run on every instance: the system status check, for the AWS host; the instance status check, for your operating system; and the attached EBS status check, for the volumes it uses, whose metric exists only on Nitro instances. Application status checks, which test your app over HTTP or HTTPS, are opt-in, and performance status checks run only on some GPU instance types (P5, P5e, P5en, P6-B200 and P6-B300). Results appear in the console and as CloudWatch metrics such as `StatusCheckFailed_System` and `StatusCheckFailed_AttachedEBS`.",
    "ex": "An instance shows a failed status check in the console. Which check failed decides the next step: a system check means stop and start; an instance check means read the system log and fix the operating system.",
    "vs": "A load balancer health check tests whether an application answers. An instance can pass its EC2 status checks while its application is down.",
    "test": "System check fails: AWS side; stop and start an EBS-backed instance to move hosts. Instance check fails: customer side, such as network or startup configuration, exhausted memory, a corrupted file system or an incompatible kernel. A full disk is not on AWS's list. A CloudWatch alarm can reboot or recover the instance automatically.",
    "see": [
      "system-status-check",
      "instance-status-check",
      "stop-and-start",
      "cloudwatch"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:status-check"
    ]
  },
  {
    "id": "system-status-check",
    "term": "System status check",
    "full": "Amazon EC2",
    "topic": "aws-core",
    "match": [
      "system status check"
    ],
    "short": "The EC2 status check that tests the AWS systems under an instance: the physical host, its power, its network connectivity and its software.",
    "more": "A failure is on the AWS side, so nothing inside the instance fixes it. Wait for AWS to repair it, or stop and start an EBS-backed instance, which in most cases moves it to a new host. Instance store-backed instances must be replaced.",
    "ex": "An instance fails the system status check and the customer cannot wait. Advise stop and start, not reboot, and warn that instance store data is lost and a non-Elastic public IPv4 address changes.",
    "vs": "The instance status check tests the guest operating system. Memory aid: system check, AWS problem; instance check, customer problem.",
    "test": "System check failed, instance check passed: AWS host or network problem. Fix for EBS-backed instances: stop and start, which moves hosts. A reboot stays on the same host and does not help.",
    "see": [
      "status-check",
      "instance-status-check",
      "stop-and-start",
      "ebs"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:system-status-check"
    ]
  },
  {
    "id": "instance-status-check",
    "term": "Instance status check",
    "full": "Amazon EC2",
    "topic": "aws-core",
    "match": [
      "instance status check"
    ],
    "short": "The EC2 status check that tests the instance's own software and network configuration; AWS sends an ARP request (a basic local network lookup) to its network interface.",
    "more": "Common causes of failure: wrong network or startup configuration, exhausted memory, a corrupted file system, an incompatible kernel, or a failed system check. The customer fixes these, for example by rebooting or correcting the configuration.",
    "ex": "After a kernel update, an instance fails only the instance status check. Its system log shows a kernel panic at boot. The customer repairs the root volume from a rescue instance and restores the old kernel.",
    "vs": "The system status check covers AWS hardware and network, and stop and start fixes it. An instance check failure usually comes from inside the instance, so moving hosts rarely helps.",
    "test": "Instance check failed, system check passed: the problem is inside the guest operating system. Read the system log and instance screenshot, then fix boot, disk, memory or network configuration.",
    "see": [
      "status-check",
      "system-status-check",
      "guest-os",
      "kernel"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:instance-status-check"
    ]
  },
  {
    "id": "stop-and-start",
    "term": "Stop and start",
    "full": "Amazon EC2 instance",
    "topic": "aws-core",
    "match": [
      "stop and start"
    ],
    "short": "Stopping an EBS-backed instance and starting it again; unlike a reboot, AWS usually places it on a different physical host.",
    "more": "Only EBS-backed instances can stop. The instance keeps its EBS volumes, private IP addresses and any Elastic IP address, but gets a new public IPv4 address and loses instance store data.",
    "ex": "A server failing its system status check is stopped and started and lands on healthy hardware. The customer's DNS record breaks, because it pointed at the old public IP; an Elastic IP address would have kept it.",
    "vs": "Reboot: same host, an operating system restart, everything kept. Stop and start: new host, new public IPv4. Terminate: the instance is deleted, along with root volumes set to delete on termination.",
    "test": "Stop and start fixes a failed system status check on an EBS-backed instance, because it moves hosts. Warn about lost instance store data and a changed public IPv4 address.",
    "see": [
      "system-status-check",
      "instance-store",
      "elastic-ip",
      "ebs"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:stop-and-start"
    ]
  },
  {
    "id": "guest-os",
    "term": "Guest operating system",
    "topic": "aws-core",
    "match": [
      "guest operating system",
      "guest OS"
    ],
    "short": "The operating system that runs inside an EC2 instance, such as Amazon Linux or Windows Server, as opposed to the host software AWS runs underneath.",
    "more": "The customer installs, patches, configures and secures it, including its firewall and user accounts. AWS has no access inside it.",
    "ex": "A customer asks AWS to patch a vulnerable OpenSSL package on their EC2 instances. That is their task; AWS Systems Manager Patch Manager can automate it.",
    "vs": "The hypervisor and host belong to AWS; the guest operating system belongs to the customer. With managed services such as RDS, AWS patches the operating system for you.",
    "test": "Shared responsibility trap: patching the guest operating system on EC2 is the customer's job. A failed instance status check points to a problem here.",
    "see": [
      "shared-responsibility",
      "hypervisor",
      "instance-status-check",
      "kernel"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:guest-os"
    ]
  },
  {
    "id": "hypervisor",
    "term": "Hypervisor",
    "topic": "aws-core",
    "match": [
      "hypervisor",
      "virtualization layer"
    ],
    "short": "The software layer on a physical server that runs many virtual machines and keeps them isolated; on current EC2 instances it is part of the AWS Nitro System.",
    "more": "Each EC2 instance is a virtual machine on a host that AWS manages. The hypervisor gives each instance its share of CPU, memory and devices.",
    "ex": "In a shared responsibility question, maintaining the hypervisor, replacing failed host hardware and securing the data center are AWS tasks. Patching the guest operating system is the customer's.",
    "vs": "The hypervisor runs on the host and belongs to AWS. The guest operating system runs inside the instance and belongs to the customer.",
    "test": "Hypervisor, host, virtualization layer, hardware, facilities: AWS. Guest operating system, applications, data, security groups, IAM: customer.",
    "see": [
      "shared-responsibility",
      "guest-os",
      "ec2"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:hypervisor"
    ]
  },
  {
    "id": "instance-store",
    "term": "Instance store",
    "full": "Amazon EC2",
    "topic": "aws-core",
    "match": [
      "instance store"
    ],
    "short": "Temporary block storage on disks physically attached to the EC2 host; very fast, but its data disappears when the instance stops, hibernates or terminates.",
    "more": "Data survives a reboot. It is lost on stop, hibernation, termination, or failure of the underlying disk. You can add instance store volumes only at launch, and their data is not saved when you create an AMI (machine image) from the instance.",
    "ex": "A customer stops an instance to resize it and loses a cache directory. The directory was on an instance store volume; only EBS volumes keep data across a stop.",
    "vs": "EBS is network storage that persists on its own and can be snapshotted. Instance store is local, faster, included in the instance price, and temporary.",
    "test": "Instance store data is lost on stop, hibernate or terminate, but survives a reboot. Use it only for caches, buffers, or data copied elsewhere.",
    "see": [
      "ebs",
      "stop-and-start",
      "ec2"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:instance-store"
    ]
  },
  {
    "id": "ebs",
    "term": "EBS",
    "full": "Amazon Elastic Block Store",
    "topic": "aws-core",
    "match": [
      "EBS",
      "EBS volume",
      "EBS-backed"
    ],
    "short": "Network-attached block storage for EC2: a virtual disk that keeps its data when the instance stops and can be backed up with snapshots.",
    "more": "A volume lives in one Availability Zone and attaches to instances there. A Multi-AZ volume (gp3 or io2, chosen when it is created) also keeps a synchronous copy in a second zone, and you fail over to it by hand. Volume types trade price against performance: gp3 is the current general purpose SSD type, io2 gives high and steady IOPS, and st1 and sc1 are cheaper hard disk types.",
    "ex": "A customer cannot attach a volume to an instance. The volume is in `us-east-1a` and the instance in `us-east-1b`. Fix: snapshot the volume and create a new one from it in `us-east-1b`.",
    "vs": "Instance store is local to the host and temporary. S3 is object storage over HTTPS. EBS is a persistent disk, usually attached to one instance.",
    "test": "EBS volumes are bound to one Availability Zone (a Multi-AZ volume keeps a standby copy in a second zone, but fails over only by hand); snapshots move the data elsewhere. An EBS-backed instance can stop and start with its data intact. For slow disks, check the volume type and its IOPS and throughput limits.",
    "see": [
      "gp3",
      "iops",
      "ebs-snapshot",
      "instance-store"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:ebs"
    ]
  },
  {
    "id": "ebs-snapshot",
    "term": "Snapshot",
    "full": "Amazon EBS",
    "topic": "aws-core",
    "local": true,
    "match": [
      "snapshot"
    ],
    "short": "A point-in-time backup copy; for EBS, an incremental copy of a volume's blocks, stored in Amazon S3 and usable in any Availability Zone of the Region.",
    "more": "Only blocks changed since the previous snapshot are saved. Snapshots can be copied to other Regions. AWS does not take them automatically; schedule them with Amazon Data Lifecycle Manager or AWS Backup.",
    "ex": "A volume is corrupted by a bad update. The customer creates a new volume from last night's snapshot and attaches it, losing only the changes since then, which their RPO allows.",
    "vs": "A snapshot is a stored backup; a volume is the live disk an instance uses. Deleting one snapshot may free little space, because later snapshots can share its blocks.",
    "test": "Snapshots move EBS data to another Availability Zone or Region and restore lost data. They are incremental and are not taken automatically unless you schedule them.",
    "see": [
      "ebs",
      "rpo",
      "availability-zone"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:ebs-snapshot"
    ]
  },
  {
    "id": "gp3",
    "term": "gp3",
    "full": "General Purpose SSD volume type",
    "topic": "aws-core",
    "local": true,
    "match": [
      "gp3"
    ],
    "short": "The current General Purpose SSD volume type for EBS; every gp3 volume gets a baseline of 3,000 IOPS and 125 MiB/s, whatever its size.",
    "more": "More IOPS and throughput can be bought separately from size, up to 80,000 IOPS and 2,000 MiB/s (as of December 2026). There are no burst credits, so performance does not sag after a busy period.",
    "ex": "A customer moves a 2 TiB volume from gp2 to gp3 and disk I/O gets slower. gp2 gave 6,144 IOPS (3 per GiB) and 250 MiB/s, and the gp3 volume runs at the base of 3,000 IOPS and 125 MiB/s. They set at least the old values on gp3.",
    "vs": "gp2 performance grows with size, at 3 IOPS per GiB, and small volumes burst on credits. gp3 performance is set independently of size and costs up to 20% less per GiB.",
    "test": "gp3 has no burst credits, so it does not slow down after a busy period the way a small gp2 volume does. Changing gp2 to gp3 needs no detach. For a large gp2 volume, set the IOPS and the throughput yourself, at least as high as they were: AWS's own pages disagree on what it gets without a value (December 2026).",
    "see": [
      "ebs",
      "iops",
      "gp2"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:gp3"
    ]
  },
  {
    "id": "gp2",
    "term": "gp2",
    "full": "Previous General Purpose SSD volume type",
    "topic": "aws-core",
    "match": [
      "gp2",
      "BurstBalance"
    ],
    "short": "The previous General Purpose SSD volume type for EBS, whose performance grows with size: 3 IOPS per GiB, from 100 up to 16,000 IOPS.",
    "more": "Volumes smaller than 1 TiB can burst to 3,000 IOPS by spending I/O credits; the CloudWatch metric `BurstBalance` shows what is left. When the credits run out, the volume drops back to its baseline.",
    "ex": "A 100 GiB gp2 volume is fast in the morning, then slow all afternoon. Its baseline is 300 IOPS, and `BurstBalance` has fallen to zero. Moving to gp3 gives 3,000 IOPS with no credits.",
    "vs": "gp3 sets performance independently of size and has no burst credits. gp2 ties IOPS to size.",
    "test": "An EBS volume that was fast and then slowed down: gp2 burst credits are exhausted; check `BurstBalance`. Fix: a larger gp2 volume or, better, gp3.",
    "see": [
      "gp3",
      "iops",
      "ebs",
      "cloudwatch"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:gp2"
    ]
  },
  {
    "id": "iops",
    "term": "IOPS",
    "full": "Input/output operations per second",
    "topic": "aws-core",
    "match": [
      "IOPS"
    ],
    "short": "The number of read and write operations a disk can perform each second; together with throughput (MiB/s, data per second) it describes disk performance.",
    "more": "Small random reads, typical of databases, are limited by IOPS. Large sequential reads, such as scanning big files, are limited by throughput. A volume and the instance type it attaches to each have their own IOPS and throughput limits.",
    "ex": "A database feels slow. CloudWatch shows the volume's reads plus writes flat at about 3,000 per second, the gp3 baseline: the volume is at its IOPS limit. Provisioning more IOPS fixes it.",
    "vs": "IOPS counts operations; throughput counts bytes. A MiB is 1,048,576 bytes, slightly more than a megabyte. Hitting either limit makes the disk slow.",
    "test": "A disk graph that is flat at a round number means a limit was hit. Compare it with the volume's IOPS and throughput settings and with the instance type's EBS limits.",
    "see": [
      "gp3",
      "gp2",
      "ebs"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:iops"
    ]
  },
  {
    "id": "availability-zone",
    "term": "Availability Zone",
    "full": "AZ",
    "topic": "aws-core",
    "match": [
      "Availability Zone",
      "AZ"
    ],
    "short": "One or more separate data centers inside a Region, with their own power, networking and connectivity, linked to the Region's other zones by low-latency links.",
    "more": "Each Region has at least three. Spreading resources over two or more zones protects against losing one. Zone names like `us-east-1a` may point to different physical zones in different accounts; AZ IDs like `use1-az1` never do.",
    "ex": "Two accounts both report problems in `us-east-1a`, but their AZ IDs differ, so they are in different physical zones. Ask for AZ IDs when comparing across accounts.",
    "vs": "A Region is a geographic area containing several Availability Zones. A subnet lives in one zone; a VPC spans all zones of its Region.",
    "test": "High availability means at least two Availability Zones: subnets, instances or Multi-AZ databases in each. EBS volumes and subnets are zonal (an EBS Multi-AZ volume adds a standby copy in a second zone); S3 and DynamoDB are Regional.",
    "see": [
      "region",
      "subnet",
      "multi-az",
      "vpc"
    ],
    "topics": [
      "aws-core",
      "design"
    ],
    "roles": [
      "support",
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "from": [
      "aws-support-prep:availability-zone"
    ]
  },
  {
    "id": "region",
    "cased": true,
    "term": "Region",
    "full": "AWS Region",
    "topic": "aws-core",
    "match": [
      "Region"
    ],
    "short": "A separate geographic area where AWS runs its services, such as `us-east-1` in Northern Virginia, made up of at least three Availability Zones.",
    "more": "Most resources and quotas belong to one Region and are not copied elsewhere unless you set that up. A few services, such as IAM and CloudFront, are global.",
    "ex": "A customer says their instances disappeared. The console is set to `us-west-2`, but the instances run in `us-east-1`. Switching the Region selector shows them.",
    "vs": "An Availability Zone is one isolated location inside a Region. Multi-AZ designs survive the loss of a zone; only multi-Region designs survive the loss of a Region.",
    "test": "Always ask for the Region in a case. Service quotas, endpoints, KMS keys and AMIs are Regional, so something that works in one Region may be missing in another.",
    "see": [
      "availability-zone",
      "service-quota",
      "disaster-recovery"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:region"
    ]
  },
  {
    "id": "public-subnet",
    "term": "Public subnet",
    "topic": "aws-core",
    "match": [
      "public subnet"
    ],
    "short": "A subnet whose route table sends internet-bound traffic, usually 0.0.0.0/0, to an internet gateway.",
    "more": "Instances in it still need a public IPv4 or Elastic IP address, plus security group and network ACL rules that allow the traffic. Internet-facing load balancers and zonal public NAT gateways belong here.",
    "ex": "A customer turns on auto-assign public IP for a subnet, but nothing can reach its instances. The subnet's route table has no route to an internet gateway, so the subnet is still private.",
    "vs": "A private subnet has no route to an internet gateway; it may reach out through a NAT gateway. Public or private depends on the route table, not on the subnet's name.",
    "test": "What makes a subnet public? A route to an internet gateway in its route table. Not Elastic IP addresses, not an open network ACL, not being in the default VPC.",
    "see": [
      "route-table",
      "internet-gateway",
      "private-subnet",
      "subnet"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:public-subnet"
    ]
  },
  {
    "id": "private-subnet",
    "term": "Private subnet",
    "topic": "aws-core",
    "match": [
      "private subnet"
    ],
    "short": "A subnet whose route table has no route to an internet gateway, so nothing on the internet can connect to resources in it.",
    "more": "Resources there can still reach the internet outbound through a NAT gateway, and AWS services through VPC endpoints. Databases, application servers and Lambda functions attached to a VPC usually live in private subnets.",
    "ex": "A Lambda function in a VPC calls a public API and fails with `Task timed out after 3.01 seconds`. Its private subnets have no route to a NAT gateway.",
    "vs": "A public subnet routes to an internet gateway. A zonal NAT gateway sits in a public subnet, and private subnets point their 0.0.0.0/0 route at it.",
    "test": "Private subnet that needs outbound internet: route 0.0.0.0/0 to a NAT gateway. Private subnet that needs S3 or DynamoDB without internet: a gateway VPC endpoint.",
    "see": [
      "nat-gateway",
      "vpc-endpoint",
      "public-subnet",
      "route-table"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:private-subnet"
    ]
  },
  {
    "id": "elastic-ip",
    "term": "Elastic IP address",
    "topic": "aws-core",
    "match": [
      "Elastic IP address",
      "Elastic IP"
    ],
    "short": "A static public IPv4 address that stays with your account until you release it, and that you can move between instances or network interfaces.",
    "more": "An ordinary public IPv4 address changes when an instance stops and starts; an Elastic IP address does not. As of December 2026, AWS charges $0.005 per hour, about $3.65 a month, for every public IPv4 address, attached or idle, and the default quota is 5 Elastic IP addresses per Region.",
    "ex": "A customer's partners allow-list one IP address, and it changes after every stop and start. Associating an Elastic IP address keeps it fixed.",
    "vs": "A public NAT gateway also uses an Elastic IP address, which becomes the source address for outbound traffic from the private subnets behind it.",
    "test": "An Elastic IP address does not make a subnet public; the route to an internet gateway does. It gives a fixed public address that can be remapped to another instance after a failure.",
    "see": [
      "public-subnet",
      "nat-gateway",
      "stop-and-start",
      "ip-address"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:elastic-ip"
    ]
  },
  {
    "id": "vpc-endpoint",
    "term": "VPC endpoint",
    "topic": "aws-core",
    "match": [
      "VPC endpoint",
      "VPC endpoint policy",
      "VPC endpoint policies",
      "gateway endpoint",
      "interface endpoint"
    ],
    "short": "A private connection from a VPC to an AWS service, so resources reach the service without an internet gateway, NAT gateway or public IP address.",
    "more": "Gateway endpoints, for S3 and DynamoDB only, are targets in route tables and cost nothing extra. Interface endpoints use AWS PrivateLink to place network interfaces with private IP addresses in your subnets. An endpoint policy can restrict what passes; the default allows everything.",
    "ex": "S3 calls from private subnets start returning 403 after a security change. The VPC endpoint policy now allows only one bucket, and the application reads from another.",
    "vs": "A NAT gateway uses the service's public endpoint. It costs money per hour and per GB, and so does an interface endpoint. A gateway endpoint is free.",
    "test": "Private access to S3 or DynamoDB without NAT: gateway endpoint. Most other services: interface endpoint. A custom endpoint policy is one of the causes of S3 403 errors.",
    "see": [
      "private-subnet",
      "nat-gateway",
      "s3-access-denied",
      "route-table"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:vpc-endpoint"
    ]
  },
  {
    "id": "scp",
    "term": "SCP",
    "full": "Service control policy",
    "topic": "aws-core",
    "match": [
      "SCP",
      "service control policy",
      "service control policies",
      "organization SCP"
    ],
    "short": "A policy in AWS Organizations, the service that manages many accounts together, that sets the maximum permissions for member accounts; it never grants anything.",
    "more": "An action must be allowed by the SCPs and by IAM. A deny in an SCP blocks everyone in a member account, including administrators and the root user. SCPs do not affect the management account or service-linked roles (roles AWS services use for you).",
    "ex": "An account administrator gets 403 on `s3:GetObject`, and the message mentions an explicit deny in a service control policy. No IAM change can fix it; the SCP must change, in the management account.",
    "vs": "An IAM policy grants permissions to an identity. An SCP only limits what any identity in the account can be granted. Resource control policies (RCPs) set similar limits on resources.",
    "test": "Admin denied with no deny in IAM: check SCPs. SCPs filter but never grant, so an SCP allow alone gives no access.",
    "see": [
      "explicit-deny",
      "iam-policy",
      "permissions-boundary",
      "s3-access-denied"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:scp"
    ]
  },
  {
    "id": "alb",
    "term": "Application Load Balancer",
    "full": "ALB, Elastic Load Balancing",
    "topic": "aws-core",
    "match": [
      "Application Load Balancer",
      "ALB"
    ],
    "short": "The Elastic Load Balancing type that works at the HTTP and HTTPS level, routing each request by host, path or headers to targets in target groups.",
    "more": "Listeners accept connections on a port and protocol, rules choose a target group, and health checks decide which targets get traffic. An internet-facing ALB needs public subnets in at least two Availability Zones.",
    "ex": "Users get 5xx errors through an ALB. Compare `HTTPCode_ELB_5XX_Count`, errors the load balancer generated, with `HTTPCode_Target_5XX_Count`, errors the application returned, to see which side fails.",
    "vs": "A Network Load Balancer works at the TCP and UDP level and does not read HTTP. An ALB reads each HTTP request, so it can route by URL path or host name.",
    "test": "ALB codes: 502, the target closed the connection or sent a bad response; 503, no registered targets; 504, the target did not answer within the idle timeout (60 seconds by default), or accepted no connection within 10 seconds.",
    "see": [
      "load-balancer",
      "target-group",
      "health-check",
      "alb-idle-timeout"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:alb"
    ]
  },
  {
    "id": "alb-listener",
    "term": "Listener",
    "full": "Elastic Load Balancing",
    "topic": "aws-core",
    "match": [
      "listener",
      "listener rule"
    ],
    "short": "The part of a load balancer that accepts client connections on one protocol and port, such as HTTPS on 443, and sends requests to target groups.",
    "more": "Each listener has a default action and optional rules, for example by host name or URL path.",
    "ex": "An ALB listens on HTTPS 443 and forwards to targets on port 8080. Clients never use 8080, but the instances' security group must allow it from the load balancer.",
    "vs": "The listener port is where clients connect. By default, the target group port is where the load balancer sends requests and health checks on the targets.",
    "test": "Clients cannot connect: check the listener and the load balancer's security group. Targets unhealthy: check the target group port, the health check and the instances' security group.",
    "see": [
      "alb",
      "target-group",
      "alb-listener-certificate",
      "health-check"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:alb-listener"
    ]
  },
  {
    "id": "target-group",
    "term": "Target group",
    "full": "Elastic Load Balancing",
    "topic": "aws-core",
    "match": [
      "target group",
      "registered target"
    ],
    "short": "The list of destinations, called registered targets, that a load balancer sends requests to, such as instances, IP addresses or Lambda functions, sharing one health check.",
    "more": "A target gets traffic after it is registered and passes a health check. Target states include `initial`, `healthy`, `unhealthy`, `unused`, `draining` and `unavailable`.",
    "ex": "A deployment deregistered all old instances before the new ones registered. For two minutes the ALB returned 503 to every request, because the target group had no registered targets.",
    "vs": "Unhealthy targets alone do not cause 503: when every target is unhealthy, the ALB sends traffic to all of them anyway, called failing open, so users get what the targets answer, or a 502 or 504.",
    "test": "503 from an ALB: first check that the target group has registered targets in a usable state. Unhealthy targets: check that security groups allow the health check port and that the path answers.",
    "see": [
      "alb",
      "health-check",
      "http-503"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:target-group"
    ]
  },
  {
    "id": "health-check",
    "term": "Health check",
    "topic": "aws-core",
    "match": [
      "health check"
    ],
    "short": "A test request that a load balancer or another service sends regularly to each target, such as `GET /` over HTTP; targets that fail stop getting traffic.",
    "more": "On an ALB the defaults are every 30 seconds, a 5-second timeout, HTTP 200 expected, 5 passes in a row for an unhealthy target to become healthy again (a new target needs only one), and 2 failures in a row to become unhealthy. DNS failover and SageMaker endpoints use health checks too.",
    "ex": "All targets show `Target.Timeout`. Health checks go to port 8080, but the instances' security group allows only port 80 from the ALB, so the checks never get an answer.",
    "vs": "An EC2 status check tests the instance and its host. A health check tests whether the application answers on its port and path.",
    "test": "Unhealthy targets: check that security groups and network ACLs allow the health check port, that the path exists and returns the expected code, and that the app answers within the timeout. Reason codes such as `Target.ResponseCodeMismatch` say which.",
    "see": [
      "target-group",
      "health-check-reason-code",
      "status-check",
      "security-group"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:health-check"
    ]
  },
  {
    "id": "health-check-reason-code",
    "term": "Health check reason code",
    "full": "Elastic Load Balancing",
    "topic": "aws-core",
    "match": [
      "Target.Timeout",
      "Target.ResponseCodeMismatch",
      "Target.FailedHealthChecks"
    ],
    "short": "The code a load balancer shows for a target that is not healthy, saying why, such as `Target.Timeout` or `Target.ResponseCodeMismatch`.",
    "more": "Codes starting with `Elb` come from the load balancer side, and codes starting with `Target` from the target side.",
    "ex": "After a deploy, every target shows `Target.ResponseCodeMismatch`. The health check path `/health` now returns 404 because the app moved it to `/healthz`; updating the path fixes it.",
    "vs": "`Target.Timeout`: no answer in time, often a security group or network ACL dropping the check, or a hung app. `Target.ResponseCodeMismatch`: the target answered, with the wrong status code.",
    "test": "Unhealthy targets: read the reason code first. A timeout points to network rules or a hung app; a code mismatch, to the health check path or the app.",
    "see": [
      "health-check",
      "target-group",
      "security-group",
      "alb"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:health-check-reason-code"
    ]
  },
  {
    "id": "alb-idle-timeout",
    "term": "Idle timeout",
    "full": "Application Load Balancer setting",
    "topic": "aws-core",
    "match": [
      "idle timeout"
    ],
    "short": "How long a load balancer keeps a connection open while no data moves; on an ALB the default is 60 seconds, adjustable from 1 to 4,000 seconds.",
    "more": "If a target sends no response in that time, the ALB returns 504. Set the application's keep-alive timeout (how long it keeps idle connections for reuse) longer than the ALB idle timeout, or the target may close connections the ALB is reusing, causing 502 errors.",
    "ex": "A report request takes 90 seconds and always fails with 504 after exactly 60. Fix the slow request, make it asynchronous, or raise the idle timeout above 90 seconds.",
    "vs": "The connection timeout is different: if the ALB cannot open a connection to a target within 10 seconds, it also returns 504, often because a security group blocks it.",
    "test": "ALB 504 after a round number of seconds, often 60: the idle timeout was reached. Intermittent 502 errors: the application's keep-alive timeout is shorter than the ALB idle timeout.",
    "see": [
      "alb",
      "http-keep-alive",
      "http-504",
      "http-502"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:alb-idle-timeout"
    ]
  },
  {
    "id": "http-keep-alive",
    "term": "Keep-alive",
    "full": "HTTP persistent connection",
    "topic": "aws-core",
    "match": [
      "keep-alive",
      "keep-alive timeout"
    ],
    "short": "Keeping a TCP connection open after an HTTP response so later requests can reuse it; the keep-alive timeout is how long an idle connection stays open.",
    "more": "Reuse saves a new TCP and TLS handshake per request. Each side closes connections idle longer than its own timeout.",
    "ex": "An app behind an ALB closes idle connections after 5 seconds; the ALB keeps them for 60. When the ALB reuses one the app just closed, the client gets 502.",
    "vs": "The ALB idle timeout is the load balancer's limit for idle connections; the app's keep-alive timeout should be longer, so the load balancer closes them first.",
    "test": "Random ALB 502 errors, often after quiet periods: the target's keep-alive timeout is shorter than the load balancer's idle timeout. Make the app's timeout longer.",
    "see": [
      "alb-idle-timeout",
      "http-502",
      "alb",
      "tcp"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:http-keep-alive"
    ]
  },
  {
    "id": "alb-listener-certificate",
    "term": "Listener certificate",
    "full": "Load balancer HTTPS listener",
    "topic": "aws-core",
    "match": [
      "listener certificate"
    ],
    "short": "The TLS certificate on an HTTPS listener, the part of a load balancer that accepts client connections on a port; it proves the site's identity to clients.",
    "more": "Certificates usually come from AWS Certificate Manager (ACM), which can renew the certificates it issues automatically. An expired or mismatched certificate shows up as browser TLS errors, before any HTTP status code exists.",
    "ex": "Users see a certificate warning for `shop.example.com`. The HTTPS listener presents a certificate for `www.example.com` only. Adding a matching certificate fixes it; the targets are fine.",
    "vs": "A certificate problem breaks the TLS handshake, so clients get no HTTP response. An HTTP 503 means TLS worked and the ALB had no target to send the request to.",
    "test": "Expired listener certificate: TLS errors in the browser, not 502, 503 or 504. Any HTTP status code from the ALB means the client's TLS connection worked.",
    "see": [
      "certificate",
      "tls",
      "alb",
      "handshake"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:alb-listener-certificate"
    ]
  },
  {
    "id": "lambda",
    "term": "Lambda",
    "full": "AWS Lambda",
    "topic": "aws-core",
    "match": [
      "Lambda",
      "Lambda function",
      "AWS Lambda"
    ],
    "short": "AWS serverless compute: you upload a function, and Lambda runs it in response to events or requests, scaling automatically and billing per request and run time.",
    "more": "As of December 2026, the timeout defaults to 3 seconds and can be set up to 1,800 seconds (30 minutes). Memory ranges from 128 MB to 10,240 MB, and CPU grows with it. By default an account can run 1,000 executions at once per Region.",
    "ex": "A function in a VPC times out calling an external API: `Task timed out after 3.01 seconds`. Functions in a VPC get no public IP address, so their private subnets need a route to a NAT gateway.",
    "vs": "EC2 is a server you keep running and patch; Lambda runs only when invoked. Longer work belongs in Step Functions, ECS or AWS Batch.",
    "test": "Work longer than the maximum timeout cannot be fixed by a quota request: move it to ECS, AWS Batch or Step Functions. In a VPC, internet access needs private subnets routed to a NAT gateway; AWS services can use VPC endpoints.",
    "see": [
      "lambda-managed-instances",
      "event-source-mapping",
      "nat-gateway",
      "step-functions"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:lambda"
    ]
  },
  {
    "id": "lambda-managed-instances",
    "term": "Lambda Managed Instances",
    "full": "AWS Lambda option",
    "topic": "aws-core",
    "match": [
      "Lambda Managed Instances"
    ],
    "short": "A Lambda option that runs functions on EC2 instances in your own account and VPC, which Lambda still launches, patches and scales for you.",
    "more": "It suits steady, high-volume workloads. Unlike standard Lambda, one copy of the function can handle several requests at once. As of December 2026, asynchronous and most event source mapping invocations may run up to 5,400 seconds (90 minutes).",
    "ex": "Why does a function on Lambda Managed Instances accept a 60-minute timeout for queue work, when standard functions stop at 30 minutes? The higher limit exists only there, for asynchronous and event source mapping invocations.",
    "vs": "Standard Lambda functions run on capacity AWS owns, with a 1,800-second maximum timeout. Lambda Managed Instances run on EC2 capacity in your account.",
    "test": "1,800 seconds is the maximum for standard functions. 5,400 seconds applies only on Lambda Managed Instances, to asynchronous and event source mapping invocations, except Amazon MQ and Amazon DocumentDB sources.",
    "see": [
      "lambda",
      "event-source-mapping",
      "ec2"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:lambda-managed-instances"
    ]
  },
  {
    "id": "event-source-mapping",
    "term": "Event source mapping",
    "full": "AWS Lambda",
    "topic": "aws-core",
    "match": [
      "event source mapping"
    ],
    "short": "A Lambda resource that reads records from a queue or stream, such as SQS, Kinesis or DynamoDB Streams, and invokes a function with batches of them.",
    "more": "Lambda polls the source for you. Processing is at least once, so the same record can arrive twice, and the function must be idempotent, meaning safe to run twice on the same input.",
    "ex": "SQS messages are processed twice. The function runs longer than the queue visibility timeout (how long a received message stays hidden), so messages reappear. AWS recommends a visibility timeout of at least six times the function timeout.",
    "vs": "With a trigger such as S3 or SNS, the service pushes events to Lambda. With an event source mapping, Lambda pulls records from the source.",
    "test": "Queues and streams (SQS, Kinesis, DynamoDB Streams, Kafka) use event source mappings. Expect duplicates and make processing idempotent.",
    "see": [
      "lambda",
      "lambda-managed-instances"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:event-source-mapping"
    ]
  },
  {
    "id": "step-functions",
    "term": "Step Functions",
    "full": "AWS Step Functions",
    "topic": "aws-core",
    "match": [
      "Step Functions"
    ],
    "short": "An AWS workflow service that runs a series of steps, called a state machine, calling Lambda and other services in order, with retries and error handling.",
    "more": "Standard workflows can run for up to one year, with each step run once, unless you add a retry, and a full execution history. Express workflows run for up to five minutes and suit high-volume event processing.",
    "ex": "A video job takes 2 hours, longer than Lambda's 30-minute maximum. A Step Functions workflow splits it into steps, or starts an ECS task or AWS Batch job and waits for it to finish.",
    "vs": "Lambda runs one function for at most 1,800 seconds. Step Functions coordinates many steps and can wait for up to a year.",
    "test": "Work longer than the Lambda timeout, or several steps with retries: Step Functions to orchestrate, and ECS or AWS Batch for long-running compute.",
    "see": [
      "lambda",
      "ecs",
      "aws-batch"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:step-functions"
    ]
  },
  {
    "id": "ecs",
    "term": "ECS",
    "full": "Amazon Elastic Container Service",
    "topic": "aws-core",
    "match": [
      "ECS"
    ],
    "short": "AWS's managed container service: it runs containers as tasks and services, on EC2 instances or on Fargate, serverless capacity with no instances to manage.",
    "more": "A task definition describes the containers, CPU, memory and IAM role. A service keeps a set number of tasks running and can register them in a load balancer's target group.",
    "ex": "A batch job runs for 3 hours, far beyond the Lambda limit. Packaged as a container, it runs as an ECS task on Fargate, with no time limit and no servers to manage.",
    "vs": "Lambda runs short functions with a timeout. ECS runs containers for as long as needed. EKS also runs containers, using Kubernetes.",
    "test": "Long-running or always-on container work: ECS or EKS. Short event-driven code: Lambda. Large queues of batch jobs: AWS Batch.",
    "see": [
      "lambda",
      "aws-batch",
      "step-functions",
      "target-group"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:ecs"
    ]
  },
  {
    "id": "aws-batch",
    "term": "AWS Batch",
    "topic": "aws-core",
    "match": [
      "AWS Batch"
    ],
    "short": "A managed service that queues batch computing jobs and runs them as containers on EC2, Spot (spare, discounted EC2) or Fargate capacity that it scales for you.",
    "more": "You submit jobs to a job queue; Batch places them in a compute environment, starts containers, and scales capacity back down when the queue empties. It runs on top of ECS or EKS.",
    "ex": "A research team processes 10,000 files every night, each taking 40 minutes. Lambda's timeout is too short; AWS Batch runs them as container jobs and shuts the capacity down afterward.",
    "vs": "Step Functions orchestrates steps; AWS Batch runs heavy compute jobs. The two are often used together.",
    "test": "Many long, compute-heavy jobs that can wait in a queue: AWS Batch. It removes the need to run your own scheduler and servers.",
    "see": [
      "ecs",
      "step-functions",
      "lambda"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:aws-batch"
    ]
  },
  {
    "id": "cloudwatch",
    "term": "CloudWatch",
    "full": "Amazon CloudWatch",
    "topic": "aws-core",
    "match": [
      "CloudWatch",
      "CloudWatch metric",
      "CloudWatch Logs",
      "CloudWatch alarm"
    ],
    "short": "The AWS monitoring service for metrics, logs and alarms about how resources and applications behave.",
    "more": "EC2 sends default metrics every 5 minutes, or every minute with detailed monitoring; status check metrics arrive every minute. Memory and disk space use are not default metrics; they need the CloudWatch agent on the instance.",
    "ex": "A customer asks why CloudWatch shows no memory graph for an instance. EC2 cannot see inside the guest operating system; installing the CloudWatch agent publishes memory metrics.",
    "vs": "CloudTrail records who called which API and when. CloudWatch records how things perform: CPU, errors, latency, log lines.",
    "test": "Who did it: CloudTrail. How is it behaving: CloudWatch. No memory metrics: the CloudWatch agent is not installed. Alarms can notify, scale, or recover an instance.",
    "see": [
      "cloudtrail",
      "status-check"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:cloudwatch"
    ]
  },
  {
    "id": "cloudtrail",
    "term": "CloudTrail",
    "full": "AWS CloudTrail",
    "topic": "aws-core",
    "match": [
      "CloudTrail",
      "CloudTrail event history",
      "CloudTrail trail"
    ],
    "short": "The AWS service that records API calls in an account: who made each call, from which IP address, when, and with what result.",
    "more": "Event history is on by default, free, and shows the last 90 days of management events, such as creating or deleting resources, in each Region. Data events, such as S3 object reads, and longer retention need a trail. An event data store in CloudTrail Lake, CloudTrail's own searchable store, also works for existing users, but Lake takes no new customers since May 31, 2026, and AWS points new users to CloudWatch.",
    "ex": "A security group rule vanished overnight. In CloudTrail event history, filter on the event name `RevokeSecurityGroupIngress` to see which user or role removed it, and from which IP address.",
    "vs": "CloudWatch shows how resources behave: metrics, logs and alarms. CloudTrail shows who changed or accessed them.",
    "test": "Who deleted, changed or called something: CloudTrail. Event history covers 90 days of management events; S3 object-level reads appear only if a trail logs data events.",
    "see": [
      "cloudwatch",
      "vpc-flow-logs",
      "iam",
      "region"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:cloudtrail"
    ]
  },
  {
    "id": "cloudfront",
    "term": "CloudFront",
    "full": "Amazon CloudFront",
    "topic": "aws-core",
    "match": [
      "CloudFront"
    ],
    "short": "AWS's content delivery network: edge locations around the world cache and serve content from your origin, such as an S3 bucket or web server, close to users.",
    "more": "A distribution is the CloudFront configuration, with a domain name such as `d111111abcdef8.cloudfront.net`. It fetches from origins over HTTP or HTTPS. The `X-Cache` response header shows hits, misses and errors.",
    "ex": "Users get 502 for one site. `curl -I` shows `X-Cache: Error from cloudfront`, and `openssl s_client -connect origin.example.com:443` shows the origin's certificate expired yesterday.",
    "vs": "A load balancer spreads traffic across targets in one Region. CloudFront caches at edge locations worldwide and forwards cache misses to the origin.",
    "test": "CloudFront 502: it cannot connect to the origin, often a TLS problem such as an expired or mismatched certificate, or a port the origin refuses. CloudFront 504: the origin is too slow, or a firewall silently drops CloudFront's requests.",
    "see": [
      "cloudfront-origin",
      "alternate-domain-name",
      "cloudfront-invalidation",
      "http-502"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:cloudfront"
    ]
  },
  {
    "id": "cloudfront-origin",
    "term": "CloudFront origin",
    "full": "Custom origin, origin domain name",
    "topic": "aws-core",
    "match": [
      "custom origin",
      "origin domain name"
    ],
    "short": "The server CloudFront fetches content from; a custom origin is any HTTP or HTTPS web server with a public DNS name, such as an EC2 instance or a load balancer.",
    "more": "The origin domain name is the host name CloudFront connects to. Over HTTPS, the origin's certificate must match that name or the forwarded Host header and come from a trusted authority, or CloudFront returns 502.",
    "ex": "CloudFront points at an ALB by its AWS DNS name, but the ALB's certificate covers only `www.example.com`. The TLS check fails and viewers get 502. Two ways to fix it: give the origin its own name, such as `origin.example.com`, with a certificate that covers it, or pass the `Host` header on.",
    "vs": "An S3 bucket origin uses S3's own access controls. A custom origin is any web server, including an S3 website endpoint.",
    "test": "CloudFront 502 with a custom origin: check that the origin's certificate matches the origin domain name, is not expired or self-signed, and that the origin supports CloudFront's protocols and ciphers.",
    "see": [
      "cloudfront",
      "certificate",
      "tls",
      "http-502"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:cloudfront-origin"
    ]
  },
  {
    "id": "cloudfront-invalidation",
    "term": "Invalidation",
    "full": "Amazon CloudFront",
    "topic": "aws-core",
    "match": [
      "invalidation",
      "CloudFront invalidation"
    ],
    "short": "A CloudFront request that removes files from the edge caches before they expire, so the next request fetches the current version from the origin.",
    "more": "Without one, CloudFront serves a cached file until its cache duration (TTL) ends. For files that change often, AWS recommends versioned file names such as `app.v2.js` instead.",
    "ex": "A new `index.html` is in S3, but CloudFront still serves the old one. An invalidation for `/index.html` makes the next request fetch the new file.",
    "vs": "S3 is strongly consistent, so stale content through CloudFront comes from the cache, not S3. S3 Versioning keeps old object versions; it does not refresh caches.",
    "test": "Old content through CloudFront, new content straight from the origin: the edge cache. Invalidate the path, or use versioned file names.",
    "see": [
      "cloudfront",
      "cloudfront-origin",
      "ttl",
      "read-after-write-consistency"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:cloudfront-invalidation"
    ]
  },
  {
    "id": "alternate-domain-name",
    "term": "Alternate domain name",
    "full": "CloudFront CNAME",
    "topic": "aws-core",
    "match": [
      "alternate domain name"
    ],
    "short": "Your own domain name, such as `www.example.com`, added to a CloudFront distribution in place of the `cloudfront.net` name it gets by default.",
    "more": "You must attach a trusted TLS certificate that covers the name, and create a DNS record (a CNAME, or a Route 53 alias) that points the name at the distribution.",
    "ex": "Adding `shop.example.com` to a distribution fails. The attached certificate covers only `www.example.com`; a certificate that includes `shop.example.com` or `*.example.com` is needed.",
    "vs": "The alternate domain name is what viewers use. The origin domain name is where CloudFront fetches from. A missing alternate domain name does not cause a 502.",
    "test": "An alternate domain name needs a matching certificate on the distribution and a DNS record pointing to it. It affects viewers' TLS, not CloudFront's connection to the origin.",
    "see": [
      "cloudfront",
      "certificate",
      "dns",
      "cloudfront-origin"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:alternate-domain-name"
    ]
  },
  {
    "id": "shared-responsibility",
    "term": "Shared responsibility model",
    "topic": "aws-core",
    "match": [
      "shared responsibility model",
      "security of the cloud",
      "security in the cloud"
    ],
    "short": "The split of security duties between AWS, which secures the cloud itself, and the customer, who secures what they put in it and how they configure it.",
    "more": "AWS handles facilities, hardware, networking, and the host and virtualization layer. The customer handles data, IAM, network settings such as security groups, and on EC2 the guest operating system. For managed services such as S3 or RDS, AWS also runs the operating system.",
    "ex": "A customer asks who patches the operating system of their EC2 web servers: they do. If they move to Lambda, AWS manages the operating system and runtime, and they keep their code and permissions.",
    "vs": "Security of the cloud is AWS's job: buildings, hosts, hypervisor. Security in the cloud is the customer's: data, access, configuration, guest operating system.",
    "test": "Physical security, host hardware, hypervisor: AWS. Guest OS patches, security groups, IAM, encryption choices, data: customer. The more managed the service, the more AWS does.",
    "see": [
      "guest-os",
      "hypervisor",
      "iam"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:shared-responsibility"
    ]
  },
  {
    "id": "well-architected",
    "term": "Well-Architected Framework",
    "full": "AWS Well-Architected",
    "topic": "aws-core",
    "match": [
      "Well-Architected",
      "Well-Architected Framework",
      "six pillars"
    ],
    "short": "AWS's set of design best practices and review questions for workloads, organized in six pillars.",
    "more": "The pillars are operational excellence, security, reliability, performance efficiency, cost optimization and sustainability. A review flags high and medium risk issues; the AWS Well-Architected Tool runs reviews in the console.",
    "ex": "A customer asks how to make an app survive the loss of an Availability Zone. The reliability pillar applies: deploy across zones, test failover, and set RTO and RPO targets.",
    "vs": "Distractor lists such as availability, scalability, elasticity, agility, security and cost describe qualities. The pillars are the six named areas.",
    "test": "Six pillars: operational excellence, security, reliability, performance efficiency, cost optimization, sustainability. Sustainability is the one most often forgotten. Playbooks, runbooks and post-incident analysis belong to operational excellence.",
    "see": [
      "rto",
      "rpo",
      "disaster-recovery"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:well-architected"
    ]
  },
  {
    "id": "rto",
    "term": "RTO",
    "full": "Recovery time objective",
    "topic": "aws-core",
    "match": [
      "RTO",
      "recovery time objective"
    ],
    "short": "The maximum acceptable delay between a service interruption and the restoration of service.",
    "more": "The business sets it, and it drives the disaster recovery strategy: a short RTO needs warm standby or active-active; a long one allows backup and restore.",
    "ex": "RTO is 4 hours: after a Region failure, the customer must have the application serving users again within 4 hours. Rebuilding from backups must finish in that time.",
    "vs": "RPO measures data loss, counted back from the failure. RTO measures downtime, counted forward from the failure.",
    "test": "RTO is how long we can be down. RPO is how much data, in time, we can lose. Lower values of either cost more.",
    "see": [
      "rpo",
      "disaster-recovery",
      "warm-standby",
      "backup-and-restore"
    ],
    "topics": [
      "aws-core",
      "design"
    ],
    "roles": [
      "support",
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "from": [
      "aws-support-prep:rto"
    ]
  },
  {
    "id": "rpo",
    "term": "RPO",
    "full": "Recovery point objective",
    "topic": "aws-core",
    "local": true,
    "match": [
      "RPO",
      "recovery point objective"
    ],
    "short": "The maximum acceptable time since the last data recovery point: the most data, measured in time, that the business can afford to lose.",
    "more": "How often data is backed up or replicated sets it: hourly snapshots allow up to an hour of loss, while continuous replication can bring it close to zero.",
    "ex": "RPO is 15 minutes, so a failure at 10:00 may lose at most the writes after 09:45. Nightly backups cannot meet that; continuous replication or frequent log backups can.",
    "vs": "RTO is how long the service may be down. RPO is how much recent data may be lost. A system can have a short RTO and a long RPO, or the reverse.",
    "test": "RPO 15 minutes means at most 15 minutes of data lost, measured back from the failure. It does not mean recover within 15 minutes; that is RTO.",
    "see": [
      "rto",
      "disaster-recovery",
      "ebs-snapshot",
      "replication"
    ],
    "topics": [
      "aws-core",
      "design",
      "databases",
      "support"
    ],
    "roles": [
      "support",
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "from": [
      "aws-support-prep:rpo"
    ]
  },
  {
    "id": "disaster-recovery",
    "term": "Disaster recovery",
    "full": "DR strategies on AWS",
    "topic": "aws-core",
    "match": [
      "disaster recovery"
    ],
    "short": "Plans and infrastructure for restoring a workload after a major failure, such as losing a Region, within the agreed RTO and RPO.",
    "more": "AWS describes four strategies, from cheapest and slowest to costliest and fastest: backup and restore, pilot light, warm standby, and multi-site active-active. Disaster recovery differs from high availability, which handles smaller failures, such as losing one Availability Zone.",
    "ex": "A customer needs recovery within minutes and accepts some cost. Warm standby fits: a smaller full copy runs in a second Region and scales up on failover.",
    "vs": "High availability keeps a service up through component or zone failures, often automatically. Disaster recovery restores it after a larger event, usually in another Region.",
    "test": "Order by cost and speed: backup and restore, pilot light, warm standby, multi-site active-active. Pick the cheapest strategy that meets the RTO and RPO.",
    "see": [
      "backup-and-restore",
      "pilot-light",
      "warm-standby",
      "multi-site-active-active"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:disaster-recovery"
    ]
  },
  {
    "id": "backup-and-restore",
    "term": "Backup and restore",
    "full": "Disaster recovery strategy",
    "topic": "aws-core",
    "match": [
      "backup and restore"
    ],
    "short": "The cheapest disaster recovery strategy: keep backups in another Region, and rebuild the infrastructure and restore the data only after a disaster.",
    "more": "Nothing runs in the recovery Region beforehand, so recovery takes longest, often hours. Infrastructure as code (templates that recreate resources) speeds it up, and backup frequency sets the RPO.",
    "ex": "An internal reporting system can be down for a day. Nightly snapshots copied to another Region, plus an AWS CloudFormation template that recreates the resources, meet that RTO at low cost.",
    "vs": "Pilot light already runs the core data layer in the recovery Region, so data is current and recovery is faster.",
    "test": "Lowest cost, longest RTO and RPO. Choose it for workloads that can tolerate hours of downtime.",
    "see": [
      "disaster-recovery",
      "pilot-light",
      "rto",
      "rpo"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:backup-and-restore"
    ]
  },
  {
    "id": "pilot-light",
    "term": "Pilot light",
    "full": "Disaster recovery strategy",
    "topic": "aws-core",
    "match": [
      "pilot light"
    ],
    "short": "A disaster recovery strategy that keeps data replicated live and core infrastructure ready in a recovery Region, with application servers switched off until needed.",
    "more": "Like the small flame in a gas heater, the core is always on. In a disaster you start and scale up the application tier, which takes some time, but little data is lost.",
    "ex": "A customer replicates its database to a second Region and keeps launch templates ready, but runs no web servers there. On failover they start the servers and switch DNS.",
    "vs": "Warm standby already runs a scaled-down but working copy that can take traffic at once. Pilot light cannot serve requests until servers are started.",
    "test": "Data replicated, servers off: pilot light. Data replicated and a small working copy running: warm standby.",
    "see": [
      "disaster-recovery",
      "warm-standby",
      "backup-and-restore"
    ],
    "topics": [
      "aws-core",
      "design"
    ],
    "roles": [
      "support",
      "solutions"
    ],
    "imp": {
      "solutions": "less"
    },
    "from": [
      "aws-support-prep:pilot-light"
    ]
  },
  {
    "id": "warm-standby",
    "term": "Warm standby",
    "full": "Disaster recovery strategy",
    "topic": "aws-core",
    "match": [
      "warm standby"
    ],
    "short": "A disaster recovery strategy that runs a scaled-down but fully working copy of the workload in another Region, ready to take traffic at once.",
    "more": "On failover it serves traffic immediately at reduced capacity, then scales up. It costs more than pilot light, because servers always run, but recovers faster.",
    "ex": "An online store keeps two small instances and a database replica running in a second Region. When the primary Region fails, DNS sends users there and capacity is scaled up.",
    "vs": "Pilot light keeps servers off. Multi-site active-active serves real traffic from every Region all the time.",
    "test": "A scaled-down copy that can serve requests immediately: warm standby. It is third in cost, after backup and restore and pilot light.",
    "see": [
      "disaster-recovery",
      "pilot-light",
      "multi-site-active-active"
    ],
    "topics": [
      "aws-core",
      "design"
    ],
    "roles": [
      "support",
      "solutions"
    ],
    "imp": {
      "solutions": "less"
    },
    "from": [
      "aws-support-prep:warm-standby"
    ]
  },
  {
    "id": "multi-site-active-active",
    "term": "Multi-site active-active",
    "full": "Disaster recovery strategy",
    "topic": "aws-core",
    "match": [
      "multi-site active-active",
      "multi-site active/active"
    ],
    "short": "The fastest and costliest disaster recovery strategy: the workload runs at full scale in several Regions and serves users from all of them at once.",
    "more": "If one Region fails, traffic simply goes to the others, so recovery time is near zero. Keeping data consistent across Regions makes it the most complex design.",
    "ex": "A global payments service runs in two Regions with replicated data, and DNS sends users to both. A Region outage only shifts traffic.",
    "vs": "Hot standby is the active/passive variant: a full-size copy waits but takes no traffic until failover. Warm standby is smaller.",
    "test": "Near-zero recovery time, at the highest cost and complexity: multi-site active-active.",
    "see": [
      "disaster-recovery",
      "warm-standby",
      "rto",
      "rpo"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:multi-site-active-active"
    ]
  },
  {
    "id": "throttling",
    "term": "Throttling",
    "topic": "aws-core",
    "match": [
      "throttling",
      "throttle",
      "throttled"
    ],
    "short": "An AWS service rejecting requests because the caller went over a request rate or capacity limit; the requests themselves are valid.",
    "more": "Error names vary by service: `ThrottlingException`, `RequestLimitExceeded` in EC2, `SlowDown` (HTTP 503) in S3, `ProvisionedThroughputExceededException` in DynamoDB, or HTTP 429 `TooManyRequestsException`.",
    "ex": "A deployment script calls `DescribeInstances` in a tight loop and gets `RequestLimitExceeded`. Adding exponential backoff with jitter, and caching results, removes the errors.",
    "vs": "A service quota caps how much you may use, such as running instances or concurrency. Throttling limits how fast you may call. Adjustable limits of either kind can be raised.",
    "test": "Throttling error: retry with exponential backoff and jitter, as AWS SDKs do by default. If it persists, lower or spread the request rate, or request a quota increase where the quota is adjustable.",
    "see": [
      "exponential-backoff",
      "service-quota",
      "aws-sdk"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:throttling"
    ]
  },
  {
    "id": "exponential-backoff",
    "term": "Exponential backoff and jitter",
    "topic": "aws-core",
    "match": [
      "exponential backoff and jitter",
      "exponential backoff",
      "backoff",
      "back off",
      "jitter"
    ],
    "short": "A retry method: wait longer after each failed attempt, for example 1, 2, then 4 seconds, and add a random amount, the jitter, to each wait.",
    "more": "Backoff gives a struggling service room to recover. Jitter spreads retries out, so thousands of clients do not retry at the same instant, the thundering herd. AWS SDKs do this for throttling and transient errors, up to a maximum number of attempts.",
    "ex": "After a brief outage, every client retries exactly 1 second later and causes a second outage. With jitter, the retries spread over the interval and the service recovers.",
    "vs": "Retrying at once in a tight loop makes throttling worse. Errors such as `AccessDeniedException` or `ValidationException` should not be retried at all.",
    "test": "Throttling or 5xx errors: retry with exponential backoff and jitter, with a cap on attempts. Permission and validation errors: fix the request instead of retrying.",
    "see": [
      "throttling",
      "aws-sdk",
      "service-quota"
    ],
    "topics": [
      "aws-core",
      "design"
    ],
    "roles": [
      "support",
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "from": [
      "aws-support-prep:exponential-backoff"
    ]
  },
  {
    "id": "service-quota",
    "term": "Service quota",
    "topic": "aws-core",
    "local": true,
    "match": [
      "quota",
      "service quota",
      "Service Quotas",
      "quota increase"
    ],
    "short": "A limit on how many resources or requests an AWS account may use, usually per Region, such as 1,000 concurrent Lambda executions by default (as of December 2026); quotas were formerly called limits.",
    "more": "Each quota has a default value and is adjustable or fixed. Adjustable quotas can be raised in the Service Quotas console or through a support case; AWS reviews each request.",
    "ex": "At peak, a customer's Lambda functions are throttled with HTTP 429. The account is at its default concurrency of 1,000 in that Region. After checking for runaway invocations, request a quota increase in Service Quotas.",
    "vs": "Throttling is the rejection you get when a rate limit is hit. Quotas also cap totals, such as 5 Elastic IP addresses per Region by default (as of December 2026).",
    "test": "Hitting a limit: check whether the quota is adjustable, request an increase in the right Region, and request it early, because approval is not instant. A fixed quota needs a design change.",
    "see": [
      "throttling",
      "region",
      "lambda"
    ],
    "topics": [
      "aws-core",
      "support",
      "customers",
      "netdeep",
      "networking",
      "deploy",
      "deployops",
      "deploytrouble",
      "iac",
      "containers",
      "serverless",
      "web",
      "webbase",
      "design"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:service-quota"
    ]
  },
  {
    "id": "aws-sdk",
    "term": "AWS SDK",
    "full": "Software development kit",
    "topic": "aws-core",
    "local": true,
    "match": [
      "AWS SDK",
      "SDK"
    ],
    "short": "AWS's code libraries for languages such as Python (Boto3), Java and JavaScript, which sign requests, call AWS APIs, and handle errors and retries.",
    "more": "By default the SDKs retry throttling and transient errors with exponential backoff and jitter, up to a configurable maximum number of attempts. The AWS CLI uses the same retry settings.",
    "ex": "A customer's debug logs show throttling errors, yet every request finally succeeded: Boto3, the Python SDK, retried them. Only errors that exhaust every attempt reach the application code.",
    "vs": "The AWS CLI is a command-line tool built on the same APIs. An SDK is a library inside the customer's own code.",
    "test": "Throttling errors in a client: let the SDK's built-in backoff work, raise its maximum attempts if needed, and reduce the request rate. Never retry in a tight loop.",
    "see": [
      "exponential-backoff",
      "throttling"
    ],
    "topics": [
      "aws-core",
      "web",
      "netdeep",
      "networking",
      "webbase",
      "containers",
      "deploy",
      "deployops",
      "databases",
      "serverless"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:aws-sdk"
    ]
  },
  {
    "id": "trusted-advisor",
    "term": "Trusted Advisor",
    "full": "AWS Trusted Advisor",
    "topic": "aws-core",
    "match": [
      "Trusted Advisor"
    ],
    "short": "An AWS service that inspects your account and recommends ways to save money, improve availability and performance, close security gaps, stay within service quotas, and run operations by best practice.",
    "more": "As of December 2026, Basic Support gets the service limit checks and selected security and fault tolerance checks. Business Support+, Enterprise Support and Unified Operations get all checks and the Trusted Advisor API.",
    "ex": "A customer wants to find idle load balancers and security groups open to the world across the account. Trusted Advisor's cost and security checks list them.",
    "vs": "CloudTrail records who called which API. Amazon Inspector scans workloads for software vulnerabilities. Trusted Advisor gives best-practice recommendations about the account.",
    "test": "Who made an API call: CloudTrail, not Trusted Advisor. Trusted Advisor answers what could be improved in cost optimization, performance, security, fault tolerance, service limits and operational excellence.",
    "see": [
      "amazon-inspector",
      "cloudtrail",
      "service-quota"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:trusted-advisor"
    ]
  },
  {
    "id": "amazon-inspector",
    "term": "Amazon Inspector",
    "topic": "aws-core",
    "match": [
      "Amazon Inspector"
    ],
    "short": "A vulnerability management service that continually scans EC2 instances, container images in Amazon ECR (the AWS container registry), and Lambda functions for software vulnerabilities and unintended network exposure.",
    "more": "Each problem becomes a finding with a severity score adjusted to your environment. It rescans automatically when software changes or a new CVE, a public vulnerability record, is published.",
    "ex": "A customer must show that no instance runs a library with a critical CVE. Amazon Inspector findings, filtered by severity, list the affected instances and the fixed package versions.",
    "vs": "Trusted Advisor checks account settings against best practices. Inspector checks software inside workloads for vulnerabilities. CloudTrail records API activity.",
    "test": "Software vulnerabilities and CVEs on EC2, containers or Lambda: Amazon Inspector. It does not record API calls; that is CloudTrail.",
    "see": [
      "trusted-advisor",
      "cloudtrail",
      "ec2"
    ],
    "topics": [
      "aws-core"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:amazon-inspector"
    ]
  }
]);
