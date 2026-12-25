// Web and mobile interview guide, part 7: questions that AWS support and cloud interviews ask and the guide didn't answer yet.
// Storage, roles, where to run an app, web servers, a slow LAMP server, and files through API Gateway. Written 2026-12-23.
// Which report asks what: research/56-more-questions-aws-support-2026-12-23.md. Every AWS and Nginx fact was read on the linked page that day.
// The slow LAMP server came on 2026-12-24 (research/63-check-support-cloud.md): its facts were read that day, and its outputs come from a test.
(function () {
  var G = window.INTERVIEW.web;
  G.sources = G.sources || {};
  Object.assign(G.sources, {
    x_r38472: { t: "PracHub: Capgemini cloud engineer, story reported August 2025 (second-hand)", u: "https://prachub.com/interview-experiences/capgemini-cloud-platform-engineer-interview-with-aws-storage-kubernetes-and-pipeline-questions-38472" },
    x_r38471: { t: "PracHub: Capgemini cloud engineer, story reported June 2025 (second-hand)", u: "https://prachub.com/interview-experiences/capgemini-cloud-platform-engineer-interview-with-aws-infrastructure-and-terraform-at-a-walk-in-38471" },
    x_r17849: { t: "PracHub: Vanguard cloud engineer, story reported February 2026 (second-hand)", u: "https://prachub.com/interview-experiences/vanguard-cloud-engineer-panel-on-aws-vpc-access-and-iam-17849" },
    x_r37466: { t: "PracHub: Infosys cloud engineer, story reported December 2025 (second-hand)", u: "https://prachub.com/interview-experiences/infosys-cloud-and-platform-engineer-interview-on-aws-python-and-deployment-decisions-37466" },
    x_r37811: { t: "PracHub: Infosys DevOps engineer, story reported July 2026 (second-hand)", u: "https://prachub.com/interview-experiences/infosys-devops-engineer-interview-on-aws-and-deployment-troubleshooting-37811" },
    x_r37385: { t: "PracHub: Apple site reliability engineer, story reported December 2025 (second-hand)", u: "https://prachub.com/interview-experiences/apple-site-reliability-engineer-interview-on-linux-networking-and-nginx-37385" },
    x_rgdweb: { t: "Glassdoor: an Amazon question page, undated (seen in search results only)", u: "https://www.glassdoor.ca/Interview/RAID-Docker-DevOpS-Difference-between-application-servers-and-web-servers-High-availability-of-databases-basic-network-QTN_2034814.htm" },
    x_rlamp1: { t: "Glassdoor: Amazon cloud support engineer (Linux), question list with an interview of August 2021 (seen in search results only)", u: "https://static.glassdoor.fr/Interview/cloud-support-interview-questions-SRCH_KO0,13_IP937.htm" },
    x_rlamp2: { t: "Glassdoor: Amazon cloud support engineer, interview of December 2021 (seen in search results only)", u: "https://www.glassdoor.com/Interview/Amazon-Interview-RVW56157133.htm" },
    x_rlamp3: { t: "Glassdoor: Amazon cloud support engineer (Linux), interview of December 2023 (seen in search results only)", u: "https://www.glassdoor.com.au/Interview/Amazon-Interview-E6036-RVW82591037.htm" },
    x_alamp: { t: "Amazon Linux 2023: install a LAMP server", u: "https://docs.aws.amazon.com/linux/al2023/ug/ec2-lamp-amazon-linux-2023.html" },
    x_fpmconf: { t: "PHP: settings of PHP-FPM", u: "https://www.php.net/manual/en/install.fpm.configuration.php" },
    x_ngbegin: { t: "nginx: beginner's guide, with the master and the worker processes", u: "https://nginx.org/en/docs/beginners_guide.html" },
    x_ngmain: { t: "nginx: core settings, with the connections of a worker", u: "https://nginx.org/en/docs/ngx_core_module.html" },
    x_nglog: { t: "nginx: the access log, with $request_time", u: "https://nginx.org/en/docs/http/ngx_http_log_module.html" },
    x_ngup: { t: "nginx: servers behind it, with $upstream_response_time", u: "https://nginx.org/en/docs/http/ngx_http_upstream_module.html" },
    x_aphp: { t: "Apache wiki: ways to run PHP, and why not mod_php", u: "https://cwiki.apache.org/confluence/display/HTTPD/php" },
    x_apmpm: { t: "Apache: MaxRequestWorkers", u: "https://httpd.apache.org/docs/2.4/mod/mpm_common.html" },
    x_apperf: { t: "Apache: performance tuning, memory and the number of processes", u: "https://httpd.apache.org/docs/2.4/misc/perf-tuning.html" },
    x_myslow: { t: "MySQL: slow query log", u: "https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/slow-query-log.html" },
    x_myproc: { t: "MySQL: SHOW PROCESSLIST", u: "https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/show-processlist.html" },
    x_myexp: { t: "MySQL: EXPLAIN output, with the types of access", u: "https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/explain-output.html" },
    x_my95: { t: "MySQL 9.5: EXPLAIN prints a tree", u: "https://docs.oracle.com/cd/E17952_01/mysql-9.7-relnotes-en/news-9-5-0.html" },
    x_sostore: { t: "Stack Overflow: EFS, EBS or S3 (226,000 views)", u: "https://stackoverflow.com/questions/29575877/aws-efs-vs-ebs-vs-s3-differences-when-to-use" },
    x_soeb: { t: "Stack Overflow: EC2 or Elastic Beanstalk (169,000 views)", u: "https://stackoverflow.com/questions/25956193/difference-between-amazon-ec2-and-aws-elastic-beanstalk" },
    x_sorole: { t: "Stack Overflow: IAM role or IAM user (77,000 views)", u: "https://stackoverflow.com/questions/46199680/difference-between-iam-role-and-iam-user-in-aws" },
    x_s3key: { t: "S3 user guide: naming objects", u: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html" },
    x_s3note: { t: "S3 user guide: what an event contains", u: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/notification-content-structure.html" },
    x_ebssh: { t: "Elastic Beanstalk guide: eb ssh", u: "https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/eb3-ssh.html" },
    x_eblogs: { t: "Elastic Beanstalk guide: eb logs", u: "https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/eb3-logs.html" },
    x_somulti: { t: "Stack Overflow: multipart uploads through API Gateway (129,000 views)", u: "https://stackoverflow.com/questions/41756190/api-gateway-post-multipart-form-data" },
    x_ebs: { t: "Amazon EBS: volumes", u: "https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volumes.html" },
    x_ebsuse: { t: "Amazon EBS: make a volume available for use", u: "https://docs.aws.amazon.com/ebs/latest/userguide/ebs-using-volumes.html" },
    x_ebsatt: { t: "Amazon EBS: attach a volume", u: "https://docs.aws.amazon.com/ebs/latest/userguide/ebs-attaching-volume.html" },
    x_ebscre: { t: "Amazon EBS: create a volume", u: "https://docs.aws.amazon.com/ebs/latest/userguide/ebs-creating-volume.html" },
    x_ebsmulti: { t: "Amazon EBS: Multi-Attach", u: "https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volumes-multi.html" },
    x_efs: { t: "Amazon EFS: what it is", u: "https://docs.aws.amazon.com/efs/latest/ug/whatisefs.html" },
    x_efsnet: { t: "Amazon EFS: security groups", u: "https://docs.aws.amazon.com/efs/latest/ug/network-access.html" },
    x_efstr: { t: "Amazon EFS: troubleshooting mounts", u: "https://docs.aws.amazon.com/efs/latest/ug/troubleshooting-efs-mounting.html" },
    x_s3obj: { t: "Amazon S3: objects", u: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingObjects.html" },
    x_s3files: { t: "Amazon S3: S3 Files, a bucket as a file system", u: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-files.html" },
    x_islife: { t: "Amazon EC2: how long instance store data lives", u: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-store-lifetime.html" },
    x_preserve: { t: "Amazon EC2: what happens to volumes at termination", u: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/preserving-volumes-on-termination.html" },
    x_role: { t: "IAM: roles", u: "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html" },
    x_iambest: { t: "IAM: security best practices", u: "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html" },
    x_aagen: { t: "IAM Access Analyzer: a policy from what was used", u: "https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-policy-generation.html" },
    x_roleec2: { t: "IAM: a role for applications on EC2", u: "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_switch-role-ec2.html" },
    x_rolepass: { t: "IAM: permission to pass a role", u: "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_passrole.html" },
    x_roletr: { t: "IAM: troubleshooting roles", u: "https://docs.aws.amazon.com/IAM/latest/UserGuide/troubleshoot_roles.html" },
    x_anywhere: { t: "IAM Roles Anywhere", u: "https://docs.aws.amazon.com/rolesanywhere/latest/userguide/introduction.html" },
    x_stsar: { t: "STS: AssumeRole", u: "https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRole.html" },
    x_taskrole: { t: "Amazon ECS: the task role", u: "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-iam-roles.html" },
    x_execrole: { t: "Amazon ECS: the task execution role", u: "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_execution_IAM_role.html" },
    x_compguide: { t: "AWS decision guide: compute", u: "https://docs.aws.amazon.com/decision-guides/latest/decision-guides/choosing-aws-compute-service.html" },
    x_farlam: { t: "AWS decision guide: Fargate or Lambda, with prices", u: "https://docs.aws.amazon.com/decision-guides/latest/decision-guides/fargate-or-lambda.html" },
    x_lamprice: { t: "Lambda: prices", u: "https://aws.amazon.com/lambda/pricing/" },
    x_farprice: { t: "Fargate: prices", u: "https://aws.amazon.com/fargate/pricing/" },
    x_ebwhat: { t: "Elastic Beanstalk: what it is", u: "https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/Welcome.html" },
    x_fargate: { t: "Amazon ECS: Fargate", u: "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/AWS_Fargate.html" },
    x_express: { t: "Amazon ECS: Express Mode", u: "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/express-service-overview.html" },
    x_apprun: { t: "AWS App Runner: closed to new customers", u: "https://docs.aws.amazon.com/apprunner/latest/dg/what-is-apprunner.html" },
    x_mdnweb: { t: "MDN: what a web server is", u: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_web_server" },
    x_gunicorn: { t: "Gunicorn: deploying behind a proxy", u: "https://gunicorn.org/deploy/" },
    x_tomcat: { t: "Apache Tomcat: a web server in front", u: "https://tomcat.apache.org/connectors-doc/common_howto/proxy.html" },
    x_ngcore: { t: "nginx: core HTTP module", u: "https://nginx.org/en/docs/http/ngx_http_core_module.html" },
    x_ngreq: { t: "nginx: how it picks a server block", u: "https://nginx.org/en/docs/http/request_processing.html" },
    x_ngproxy: { t: "nginx: proxy module", u: "https://nginx.org/en/docs/http/ngx_http_proxy_module.html" },
    x_ngsrccore: { t: "nginx source: \"directory index is forbidden\"", u: "https://github.com/nginx/nginx/blob/master/src/http/ngx_http_core_module.c" },
    x_ngsrcstat: { t: "nginx source: when a file gives 403 or 404", u: "https://github.com/nginx/nginx/blob/master/src/http/modules/ngx_http_static_module.c" },
    x_ngselinux: { t: "nginx blog: SELinux and nginx", u: "https://www.f5.com/company/blog/nginx/using-nginx-plus-with-selinux" },
    x_namei: { t: "namei(1)", u: "https://man7.org/linux/man-pages/man1/namei.1.html" },
    x_binflow: { t: "API Gateway: how bodies are converted", u: "https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-payload-encodings-workflow.html" },
    x_binset: { t: "API Gateway: turn on binary support", u: "https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-payload-encodings-configure-with-console.html" },
    x_presign: { t: "Amazon S3: upload with a presigned URL", u: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/PresignedUrlUploadObject.html" }
  });
  G.topics = (G.topics || []).concat([
    { id: "aws-storage", group: "hosting", imp: "more", title: "S3, EBS or EFS: which storage, and how a server reaches it",
      terms: ["s3", "ebs", "nfs", "file-system", "availability-zone", "ebs-snapshot"],
      what: "AWS has three main places for files. **EBS** is a virtual disk for a server. **EFS** is a shared folder that many Linux servers can open at the same time. **S3** keeps whole files, called objects, behind an API. The choice depends on how the app reads its data, and on how many servers need it. [[x_ebs x_efs x_s3obj]]",
      why: "More important: a cloud engineer candidate was asked about S3, EBS and EFS, and how volumes are mounted (August 2025). A question that compares the three has 226,000 views on Stack Overflow, so customers mix them up too. [[x_r38472 x_sostore]]",
      table: { head: ["The app needs", "Use", "How a server reaches it", "Watch for"],
        rows: [
          ["A disk for one server: the system, a database", "EBS", "Attach it, make a file system once, mount it [[x_ebsuse]]", "The volume and the server must be in the same Availability Zone [[x_ebsatt]]"],
          ["One folder for many servers", "EFS", "Mount it over NFS, port 2049 [[x_efsnet]]", "Windows servers on EC2 aren't supported [[x_efs]]"],
          ["Uploads, images, backups, logs", "S3", "Through the API, with a role that allows it", "Nothing is mounted. One object can be up to 50 TB [[x_s3obj]]"],
          ["Scratch space that may be lost", "Instance store", "A disk that comes with some instance types", "It's empty after a stop, a hibernation or a termination [[x_islife]]"]
        ] },
      ex: { label: "A new, empty EBS volume on Linux, step by step",
        code: "lsblk                            # the new disk is there, with no mount point\nsudo file -s /dev/nvme1n1        # \"data\" means: no file system on it yet\nsudo mkfs -t xfs /dev/nvme1n1    # only if it's empty, because this erases the disk\nsudo mkdir /data\nsudo mount /dev/nvme1n1 /data\nsudo blkid                       # the UUID for the line in /etc/fstab",
        note: "The mount is gone after a reboot unless `/etc/fstab` has a line for it. Use the UUID there, because device names can change. [[x_ebsuse]]" },
      breaks: [
        "**Attached isn't mounted.** The console says that the volume is attached, but `df -h` doesn't show it. It still needs a file system and a mount. [[x_ebsuse]]",
        "**A format erases data.** `mkfs` on a volume that already has a file system deletes what's on it. A volume made from a snapshot usually has one. [[x_ebsuse]]",
        "**The EFS mount hangs, then times out.** The security group of the mount target doesn't let port 2049 in from the servers. [[x_efstr]]",
        "**The data left with the server.** By default, the root volume is deleted when the instance is terminated. [[x_preserve]]",
        "**S3 says `NoSuchKey`, but you can see the file.** The key is the whole path, and capital letters count: `photos/Cat.jpg` isn't `photos/cat.jpg`. In an S3 event the name is encoded, so a space arrives as `+`. And a caller who may not list the bucket gets a 403 for a missing file, not a 404. [[x_s3key x_s3note s_get]]"
      ],
      checks: [
        "What is it now? `df -hT` shows the type: `xfs` or `ext4` is a disk, `nfs4` is EFS.",
        "`lsblk` shows every disk, also one that isn't mounted.",
        "EBS: are the volume and the server in the same Availability Zone?",
        "EFS: may the server reach the mount target on port 2049?"
      ],
      q: "When do you use S3, EBS or EFS, and how does a server get to each one?",
      a: "I ask two things: how does the app read its data, and how many servers need it? If one server needs a disk, for the system or for a database, I use EBS. It's a virtual disk. I create it in the same Availability Zone as the server and attach it. On Linux I'm not done yet: I make a file system on it once, mount it, and add it to fstab so that it comes back after a reboot. If many Linux servers need the same folder, I use EFS. Each one mounts it over the network with NFS, so port 2049 has to be open. If the app works with whole files, like uploads, images or backups, I use S3. Nothing is attached there. The app calls the S3 API with a role that allows it. Then I check two things that surprise people. The root disk is deleted with the server by default. And a volume can't be attached in another zone: for that, I take a snapshot and create a new volume from it.",
      basis: "know",
      short: "I ask how the app reads its data, and how many servers need it. One server that needs a disk: EBS, in the same Availability Zone. I attach it, make a file system once, and mount it. One folder for many Linux servers: EFS, mounted over NFS on port 2049. Whole files, like uploads and backups: S3, where nothing is mounted and the app calls an API with a role.",
      points: [
        "EBS is a disk for one server, in the same Availability Zone.",
        "EFS is a shared folder for many Linux servers, over NFS.",
        "S3 holds whole files behind an API, so nothing is mounted.",
        "After you attach EBS on Linux, you still make a file system and mount it.",
        "By default, the root disk is deleted when the instance is terminated."
      ],
      next: [
        { q: "The volume is attached, but Linux doesn't show the space. Why?",
          a: "Attaching only adds a disk. `lsblk` shows it without a mount point. If `sudo file -s` says `data`, it's empty, so I make a file system and mount it. If it already has one, I only mount it, because a format would erase the data. [[x_ebsuse]]" },
        { q: "How do you move a volume to another Availability Zone?",
          a: "A volume can be attached only in its own zone. So I take a snapshot and create a new volume from it in the other zone. There's also a newer multi-AZ kind of volume that keeps a copy in a second zone for a failover. [[x_ebsatt x_ebscre x_ebs]]" },
        { q: "Can two servers share one EBS volume?",
          a: "Only some Provisioned IOPS volumes allow it, inside one zone. And normal file systems such as XFS aren't made for two servers that write at the same time. For a shared folder, EFS is the simple answer. [[x_ebsmulti]]" },
        { q: "The app can only read files from a folder, but the data is in S3. What now?",
          a: "S3 Files can show a bucket as a shared file system on EC2, ECS, EKS and Lambda. The other way is a small job that copies the files to the server first. [[x_s3files]]" }
      ] },
    { id: "iam-role", group: "access", imp: "more", title: "What an IAM role is, and why not an access key",
      terms: ["iam-role", "trust-policy", "iam-policy", "aws-sts", "instance-profile", "task-role"],
      what: "An IAM role is a set of permissions without a password or a fixed key. Whoever may use it **assumes** it, and gets credentials that expire by themselves. Two policies belong to it. The **trust policy** says who may assume the role. The **permissions policy** says what the role may do. [[x_role]]",
      why: "More important: one cloud engineer candidate had to explain IAM roles (June 2025), another had to secure access with IAM (February 2026), and customers ask for the difference too: 77,000 views on Stack Overflow. [[x_r38471 x_r17849 x_sorole]]",
      table: { head: ["Who needs access", "Use", "Where the credentials come from"],
        rows: [
          ["An app on EC2", "A role, attached through an instance profile", "The instance's metadata service, which renews them before they expire [[x_roleec2]]"],
          ["An app in an ECS task", "The task role", "ECS hands them to the containers. The task execution role is another one: ECS uses it to pull the image and send logs [[x_taskrole x_execrole]]"],
          ["A Lambda function", "Its execution role", "Lambda assumes it for the function [[l_role]]"],
          ["A server outside AWS", "A role through IAM Roles Anywhere", "The server shows a certificate [[x_anywhere]]"],
          ["A person", "Sign-in with the company account, and a role behind it", "Temporary credentials after the sign-in [[x_iambest]]"],
          ["A tool that can use nothing else", "An access key of an IAM user with few rights", "A fixed key, kept as a secret and replaced when needed [[x_iambest]]"]
        ] },
      ex: { label: "A trust policy: EC2 may assume this role",
        code: "{\n  \"Version\": \"2012-10-17\",\n  \"Statement\": [{\n    \"Effect\": \"Allow\",\n    \"Principal\": { \"Service\": \"ec2.amazonaws.com\" },\n    \"Action\": \"sts:AssumeRole\"\n  }]\n}" },
      breaks: [
        "**The service can't assume the role.** The trust policy doesn't name that service or account. [[x_roletr]]",
        "**`iam:PassRole` is missing.** Whoever sets up the service also needs permission to hand it this role. [[x_rolepass]]",
        "**The new role seems to do nothing.** An old key on the server is found first and wins. The topic SDK credentials and Region explains the order.",
        "**The two ECS roles are mixed up.** An image that can't be pulled is about the execution role. An app that can't read S3 is about the task role. [[x_taskrole x_execrole]]"
      ],
      cmds: [
        { c: "aws sts get-caller-identity", m: "Run it where the code runs. It shows the user or the role that AWS really sees." },
        { c: "aws iam get-role --role-name NAME --query Role.AssumeRolePolicyDocument", m: "The trust policy: who may assume this role." },
        { c: "aws iam list-attached-role-policies --role-name NAME", m: "The attached permissions policies: what the role may do. For inline policies, use `list-role-policies`." }
      ],
      q: "What is an IAM role, and when would you use one instead of an access key?",
      a: "A role is a set of permissions that someone can put on for a while. It has no password and no fixed key. When a server, a function or a person assumes it, AWS hands out credentials that run out by themselves. An access key is the opposite. It belongs to a user, and it works until somebody turns it off. So I use a role wherever I can. An app on EC2 gets one through an instance profile, a container gets a task role, and a Lambda function has its execution role. Then nobody has to store a secret in the code. A person signs in with the company account and gets a role too. I'd accept an access key only for a tool that can't work any other way, and then with few rights. When a role doesn't work, I check its two policies. The trust policy says who may assume it. The permissions policy says what it may do. And I run aws sts get-caller-identity where the code runs, because it often runs as somebody else than people think.",
      basis: "know",
      short: "A role is a set of permissions that a server, a function or a person can assume for a while. AWS then hands out credentials that expire by themselves. An access key belongs to a user and works until somebody turns it off. So I use roles wherever I can, and a key only when a tool needs one. If a role fails, I check who may assume it, and what it may do.",
      points: [
        "A role has permissions, but no password and no fixed key.",
        "Whoever assumes it gets credentials that expire by themselves.",
        "The trust policy says who may assume it, the permissions policy what it may do.",
        "EC2 uses an instance profile, ECS a task role, Lambda an execution role.",
        "An access key is the last choice, for tools that can't use a role."
      ],
      next: [
        { q: "The server has a role, but the app still gets AccessDenied. Where do you look?",
          a: "First at who is calling: `aws sts get-caller-identity` on that server. If it shows a user, an old key wins over the role. If it shows the role, I compare the action and the resource in the error with the role's permissions policy." },
        { q: "How long do a role's credentials last?",
          a: "One hour by default with AssumeRole, and never more than one hour when one role assumes another. On EC2, new ones are ready before the old ones expire, and the SDK picks them up. [[x_stsar x_roleec2]]" },
        { q: "How does someone in account A get access to account B?",
          a: "Account B has a role whose trust policy names account A. In account A, the person is allowed to call `sts:AssumeRole` on that role. Both sides have to agree. [[x_role x_roletr]]" },
        { q: "An access key was pushed to a public repository. What comes first?",
          a: "Deactivate the key, so that nobody can use it any more. Then look in CloudTrail for what it was used for, give the app a role or a new key, and delete the old one. Taking it out of the code isn't enough, because it stays in the Git history. [[iam_keyupd]]" },
        { q: "How do you design a role with as few rights as possible?",
          a: "One role for each app, so no app gets the rights of another. The role allows only the actions that the app calls, on the resources it uses, with a condition where one fits. If nobody knows the list, IAM Access Analyzer can write a draft policy from the calls in CloudTrail. Later I check which rights were never used, and remove them. [[x_taskrole x_iambest x_aagen]]" }
      ] },
    { id: "compute", group: "hosting", imp: "more", title: "EC2, Elastic Beanstalk, ECS or Lambda: where to run an app",
      terms: ["ec2", "beanstalk", "ecs", "fargate", "lambda", "eks"],
      what: "Four AWS services can run the same app. The difference is what the customer brings, and what they still have to look after: a whole server on EC2, an app on Elastic Beanstalk, a container on ECS, or only the code on Lambda. [[x_compguide]]",
      why: "More important: two candidates at Infosys had to choose (December 2025: Lambda or EC2, July 2026: EC2 or Beanstalk). EC2 or Beanstalk is a favorite customer question too, with 169,000 views on Stack Overflow. [[x_r37466 x_r37811 x_soeb]]",
      table: { head: ["Service", "They bring", "They still look after", "A good fit"],
        rows: [
          ["EC2", "Everything on the server", "Patches, scaling and deployments", "Special software, or full control"],
          ["Elastic Beanstalk", "The code, or a Docker image", "Platform updates. The servers run in their account [[x_ebwhat]]", "A normal web app, and a team that doesn't want to build servers"],
          ["ECS on Fargate", "A container image", "The image, its size and the scaling rules. No servers [[x_fargate]]", "Services in containers that run all day"],
          ["Lambda", "A function", "The code, its memory and its timeout", "Short work that an event starts, up to 30 minutes per run [[l_limits]]"]
        ] },
      breaks: [
        "**You name a service before you ask.** Ask first: is it code or a container, how long does one job run, how even is the traffic, and who looks after it?",
        "**You call Beanstalk a replacement for EC2.** It uses EC2. The servers run in the customer's account, and they pay for them. Beanstalk itself costs nothing extra. [[x_ebwhat]]",
        "**You offer a service that is closed.** App Runner takes no new customers. AWS points to ECS Express Mode. [[x_apprun x_express]]",
        "**You pick Kubernetes for one small app.** EKS makes sense when the team needs Kubernetes itself, its tools or its people."
      ],
      checks: [
        "What is it today: code, a container, or something installed by hand?",
        "How long does one job run, and how big is one request?",
        "Is the traffic even, or does it come in bursts, with quiet hours between them?",
        "Who patches the servers now, and do they want to go on with that?"
      ],
      q: "Where would you run a customer's web app: EC2, Elastic Beanstalk, ECS or Lambda?",
      a: "I'd ask before I name a service. What is the app today: code, a container, or something that's installed by hand? Does it run all the time, or only when something happens? How long does one job take? And who looks after it? If the work is short and an event starts it, such as an upload or an API call, I'd look at Lambda. One run can take up to 30 minutes, and there's no server to patch. If it's already in a container and runs all day, I'd take ECS on Fargate. If it's a normal web app and the team only wants to upload code, Elastic Beanstalk builds the servers, the load balancer and the scaling for them. And if they need special software or full control, it's EC2, and then patches and scaling are their job. I'd say which one I prefer and why, and what would change my mind. Kubernetes, so EKS, I'd bring in only if they need Kubernetes itself.",
      basis: "know",
      short: "I'd ask: is it code or a container, does it run all day, how long is one job, and who looks after it? Short work that an event starts fits Lambda, up to 30 minutes per run. A container that runs all day fits ECS on Fargate. A normal web app, for a team that only wants to upload code, fits Elastic Beanstalk. For special software or full control, it's EC2, and they patch it.",
      points: [
        "Ask about the app, the run time, the traffic and the team first.",
        "Lambda: short work that an event starts, up to 30 minutes per run.",
        "ECS on Fargate: containers that run all day, with no servers to patch.",
        "Elastic Beanstalk: they upload code, and it builds the servers around it.",
        "EC2: full control, and the patches and the scaling are their job."
      ],
      next: [
        { q: "What does Elastic Beanstalk do that EC2 doesn't?",
          a: "EC2 gives you a server. Beanstalk takes your code and sets up the servers, the load balancer, the scaling and the health checks for it. They're still ordinary EC2 servers in your account, so you can log in to them. [[x_ebwhat]]" },
        { q: "How do you log in to a server of Elastic Beanstalk?",
          a: "`eb ssh` finds the server and opens a shell. The server needs a key pair and a public address. If there's no rule for port 22 yet, the command opens the port to everybody for that time, so I'd limit it to my own address first. Before I log in at all, I'd read the logs with `eb logs`. [[x_ebssh x_eblogs]]" },
        { q: "When is Lambda the wrong choice?",
          a: "When one job runs longer than 30 minutes, when the software needs its own server, or when a request is larger than 6 MB. For steady, heavy traffic, I'd compare the price with containers. [[l_limits]]" },
        { q: "What are the steps to put an app on AWS?",
          a: "Package it, choose where it runs, and give it a network, a role and a place for its data and secrets. Then a domain and a certificate, a pipeline that deploys it, and alarms. At the end I test the way back, before customers arrive." },
        { q: "The app runs on one EC2 server. How do you make it survive a failure?",
          a: "Move everything that can't be lost off the server first. Then run at least two behind a load balancer, in two Availability Zones, in an Auto Scaling group that replaces a broken one." },
        { q: "Which way to host this app costs the least?",
          a: "That depends on the traffic. Few calls, or short bursts: Lambda, because you pay for each call and its running time, and nothing while nobody calls. Steady traffic all day: Fargate or EC2. There you pay for what you reserve, busy or not, but an hour of full use costs less than on Lambda. Before I promise a price, I'd put the customer's numbers into the AWS Pricing Calculator, and add the hours that somebody spends on the servers. [[x_farlam x_lamprice x_farprice]]" }
      ] },
    { id: "web-servers", group: "web", imp: "more", title: "Web server and application server, and what Nginx errors tell you",
      terms: ["http-status-code", "process", "selinux"],
      what: "A web server speaks HTTP. It hands out files and passes other requests on. An application server runs the program that builds an answer, for example with data from a database. [[x_mdnweb]] On many Linux servers, Nginx is the web server, and Gunicorn or Tomcat is the application server behind it. [[x_gunicorn x_tomcat]]",
      why: "More important: an undated Amazon report asks for the difference, and a site reliability candidate at Apple had to explain Nginx server blocks and fix a 403 or 404 (December 2025). [[x_rgdweb x_r37385]]",
      table: { head: ["Nginx answers", "What it usually means", "What to look at"],
        rows: [
          ["403", "It may not read the file, or the folder has no index page and listing is off [[x_ngsrcstat x_ngsrccore]]", "The error log: `Permission denied`, or `directory index of ... is forbidden`"],
          ["404", "No file at the path that Nginx put together from `root` or `alias` [[x_ngsrcstat x_ngcore]]", "The error log shows the full path that it tried"],
          ["413", "The body is larger than `client_max_body_size`, 1 MB by default [[x_ngcore]]", "The size of the upload, and that setting"],
          ["502", "The application server didn't answer properly: it's down, or on another port", "`connect() failed (111: Connection refused)`, then `ss -ltnp`"],
          ["504", "The application server took too long: 60 seconds without data by default [[x_ngproxy]]", "The app's own log and its slow queries"]
        ] },
      ex: { label: "A server block: files from the web server, the rest from the application server",
        code: "server {\n    listen 80;\n    server_name shop.example.com;           # the site that this block answers\n    root /var/www/shop;\n\n    location /static/ { }                   # files: /var/www/shop/static/...\n    location / {\n        proxy_pass http://127.0.0.1:8000;   # everything else goes to the app\n    }\n}\n\nsudo nginx -t                               # check the file\nsudo systemctl reload nginx                 # then load it",
        note: "If no block has the name that the browser asked for, Nginx uses the default block for that port: the first one, unless another is marked. That's how people see the wrong site. [[x_ngreq]]" },
      breaks: [
        "**`root` or `alias`.** With `root`, Nginx adds the whole path of the request to the folder. With `alias`, it replaces the part that the location matched. Mixing them up gives a 404 for a file that exists. [[x_ngcore]]",
        "**One folder above is closed.** The file is readable, but Nginx's user can't enter a folder on the way. `namei -l /var/www/shop/index.html` shows the rights on every level. [[x_namei]]",
        "**SELinux says no.** On Red Hat systems, files outside the usual web folders can have the wrong label, and Nginx may not read them. [[x_ngselinux]]"
      ],
      cmds: [
        { c: "sudo tail -20 /var/log/nginx/error.log", m: "The path that Nginx tried, and the reason." },
        { c: "curl -I http://127.0.0.1:8000/", m: "Ask the application server directly, without Nginx. If this fails too, the fault is in the app." },
        { c: "sudo nginx -T | less", m: "All active settings in one list, from every file." }
      ],
      q: "What is the difference between a web server and an application server?",
      a: "A web server speaks HTTP with the browser. It's good at handing out files, such as images and scripts, and at ending the encrypted connection. An application server runs the program. It takes a request, runs code, maybe asks the database, and builds the answer. You often see both on one machine. Nginx listens on port 443. It answers requests for files itself and passes the rest to the app, for example to Gunicorn on port 8000. That helps with slow clients and with security, because the app never talks to the internet directly. It also helps me find a fault. If images load but pages fail, the web server is fine, and I look at the app. If Nginx shows a 502, it got no proper answer from the app. If it shows a 403 or 404 for a file, I check the path and the permissions, and the error log names both. The line can be thin: some app servers speak HTTP well enough by themselves, and in the cloud a load balancer often takes over a part of the web server's job.",
      basis: "know",
      short: "A web server speaks HTTP: it hands out files, ends the encrypted connection and passes the rest on. An application server runs the program that builds the answer, often with data from a database. Nginx in front of Gunicorn is a typical pair. That helps me find a fault: a 502 from Nginx means that the app gave no proper answer. A 403 or 404 for a file is about the path or the permissions.",
      points: [
        "The web server speaks HTTP and hands out files.",
        "The application server runs the program that builds the answer.",
        "Nginx in front of Gunicorn or Tomcat is a typical pair.",
        "A 502 points at the app, a 403 or 404 for a file at the path or the permissions.",
        "The Nginx error log names the path that it tried and the reason."
      ],
      next: [
        { q: "Nginx returns 403 for a page that exists. What do you check?",
          a: "The error log first. `Permission denied` means that Nginx's user can't read the file, or can't enter a folder above it. `directory index of ... is forbidden` means that the folder has no index page. On Red Hat systems, I also check the SELinux label. [[x_ngsrcstat x_ngsrccore x_ngselinux]]" },
        { q: "What is a server block?",
          a: "The settings for one site. One Nginx can serve many sites on one address: it picks the block by the port and by the name in the Host header. [[x_ngreq]]" },
        { q: "Why put Nginx in front of Gunicorn at all?",
          a: "Gunicorn's own guide strongly recommends it. The proxy collects data from slow clients first, so that one slow client doesn't keep a worker busy. [[x_gunicorn]]" },
        { q: "The host answers ping, but the site doesn't load. What next?",
          a: "Ping only shows that the machine is reachable. I check the port next: `nc -vz HOST 443` from outside, and `ss -ltnp` on the server to see who listens. Then the web server's error log." }
      ] },
    { id: "lamp", group: "web", imp: "more", title: "A LAMP server is slow: the web server, PHP or the database?",
      terms: ["process", "curl", "db-index"],
      what: "LAMP means Linux, Apache, MySQL and PHP, often all on one server. The web server hands out files, and PHP builds the pages with data from the database. [[x_alamp]] PHP runs in a few worker processes, and each one handles one request at a time. When all of them are busy, the next request waits in line. [[x_fpmconf]]",
      why: "More important: three candidates for AWS cloud support name this question, in August 2021, December 2021 and December 2023. One of them calls it a hot one and says to know how Nginx works. [[x_rlamp1 x_rlamp2 x_rlamp3]]",
      table: { head: ["What you see", "What it means", "What to look at next"],
        rows: [
          ["A file is fast, one PHP page is slow", "The time goes into the code of that page or into its query", "The slow logs of PHP and of the database"],
          ["A file is fast, every PHP page is slow", "All PHP workers are busy, so each page waits in line", "PHP's log: `server reached pm.max_children setting`"],
          ["The file is slow too", "The machine or the network is slow. Or Apache runs PHP inside its own processes, and all of them are busy [[x_aphp]]", "`top` and `iostat`, then Apache's error log: `server reached MaxRequestWorkers setting`"],
          ["In the Nginx log, `$request_time` is high and `$upstream_response_time` is low", "The app was quick, but the client downloads slowly [[x_nglog x_ngup]]", "The size of the page, compression, a CDN"]
        ] },
      ex: { label: "An Nginx log with two times: the whole request, and the app's part of it",
        code: "log_format timing '$uri $status total=$request_time app=$upstream_response_time';\n\n/logo.txt   200 total=0.000 app=-       # a plain file, no PHP\n/order.php  200 total=1.052 app=1.052   # slow in PHP or the database\n/hello.php  200 total=5.850 app=5.849   # does nothing, but waited in line\n/export.php 200 total=3.012 app=0.009   # ready at once, slow download",
        note: "From a test server with five PHP workers. The query behind `order.php` read 2.5 million rows each time. With an index, the page took less than a millisecond. [[x_nglog x_ngup]]" },
      breaks: [
        "**More workers as the first step.** Each worker needs memory, and more workers send more queries to a database that's already slow. Find out first what they wait for. [[x_apperf]]",
        "**The slow logs are off.** PHP writes one only if `request_slowlog_timeout` is set. MySQL's is off by default too, and once it's on, it counts a query as slow only after 10 seconds. Set both to 1 second. [[x_fpmconf x_myslow]]",
        "**PHP's status page hangs too.** It shows how many requests wait, but the same workers answer it. With `pm.status_listen`, it gets an address of its own. [[x_fpmconf]]"
      ],
      cmds: [
        { c: "curl -s -o /dev/null -w \"%{time_total}\\n\" http://localhost/logo.png", m: "The seconds for a plain file, measured on the server itself. Then do the same with a PHP page. [[curl_man]]" },
        { c: "sudo grep max_children /var/log/php-fpm/error.log", m: "Was the limit reached? This is the path on Amazon Linux 2023." },
        { c: "sudo tail -20 /var/log/php-fpm/www-slow.log", m: "The slow requests, each with the file and the line of code where it waited. [[x_fpmconf]]" },
        { c: "SHOW FULL PROCESSLIST;", m: "In MySQL or MariaDB: the queries that run right now, and for how long. [[x_myproc]]" },
        { c: "EXPLAIN SELECT id, total FROM orders WHERE email = 'a@example.com';", m: "How the database runs the slow query. `type: ALL`, or `Table scan` in the newest MySQL versions, means that it reads the whole table. [[x_myexp x_my95]]" }
      ],
      q: "A customer's LAMP server is slow. How do you find out why?",
      a: "LAMP means Linux, Apache, MySQL and PHP, so there are four places to look. First I ask if every page is slow, and since when. Then I check the machine: CPU, memory and disk. If those are fine, I time two requests on the server itself, one for a plain file and one for a PHP page. If the file is fast and the page is slow, the time goes into PHP or the database. Next I check if all PHP workers are busy. A worker handles one request at a time, so a few slow queries can hold all of them, and then every other page waits in line. PHP's log says when the limit was reached. Its slow log shows me the line of code, and the database's slow log shows me the query. If that query reads the whole table, an index is the likely fix. I wouldn't just add more workers. They need memory, and they'd send even more queries to a slow database. At the end I time the same page again and compare the numbers.",
      basis: "know",
      short: "First I check the machine: CPU, memory and disk. Then I time a plain file and a PHP page on the server itself. If only the page is slow, the time goes into PHP or the database. I check if all PHP workers are busy, because then every page waits in line. PHP's slow log shows the line of code, and the database's slow log shows the query. I fix that before I add more workers.",
      points: [
        "Check the machine first: CPU, memory and disk.",
        "Time a plain file and a PHP page. If only the page is slow, it's PHP or the database.",
        "A PHP worker handles one request at a time, so a few slow queries can hold all of them.",
        "The slow logs name the line of code and the query.",
        "Find out what the workers wait for before you add more of them."
      ],
      next: [
        { q: "How does Nginx work, and why does it stay fast when PHP is slow?",
          a: "One master process reads the settings and looks after a few worker processes. Each worker serves many connections at once, because it only reacts when something happens on one of them. [[x_ngbegin x_ngmain]] A PHP worker is held by one request until the page is done. So when slow queries hold all the PHP workers, Nginx still has little to do, and it hands out files as fast as before." },
        { q: "All PHP workers are busy. Do you raise the limit?",
          a: "Only if there's enough free memory, and if the workers don't wait for a slow database. The limit is `pm.max_children`, and that number times the memory of one worker has to fit into the server. [[x_fpmconf x_apperf]] If the database is the slow part, more workers only make its work harder. Then I fix the query first." },
        { q: "The plain file is slow too. What do you suspect?",
          a: "The machine or the network first, and then Apache. In an older setup, called mod_php, Apache runs PHP inside its own processes. When slow pages hold all of them, even a small file waits, and the error log says `server reached MaxRequestWorkers setting`. [[x_aphp x_apmpm]] Nginx passes PHP to other processes, so there a file stays fast." },
        { q: "How does the log show if the app or the client is slow?",
          a: "I log two times next to each other. In Nginx, `$request_time` is the whole request, and `$upstream_response_time` is the app's part. If both are high, the app is slow. If only the first one is high, the client downloads slowly, for example a big page over a weak phone connection. [[x_nglog x_ngup]]" }
      ],
      deep: [
        "**Is the search different with Nginx instead of Apache?** Hardly. On Amazon Linux 2023, both of them pass PHP to the same pool of workers, PHP-FPM. [[x_alamp]]",
        "**How do you read PHP's slow log?** Each entry has the script, and under it the functions, the innermost first. `execute() order.php:4` above `find_order() order.php:8` means that the page waits for a query, and that line 8 asked for it. [[x_fpmconf]]"
      ] },
    { id: "ai-slow", group: "web", imp: "less", title: "An AI API gets slow: long input, long answer or a limit",
      terms: ["llm-token", "prompt-caching", "rate-limit", "retry-after", "request-id"],
      what: "A language model first reads the whole input, and then it writes the answer token by token. A token is a word or a part of one. So the wait for the first word grows with the input, and the writing grows with the length of the answer. [[ai_otps]]",
      why: "Less important: no interview report names it yet. But 13 of 139 support postings read for this site, from 11 companies, ask for knowledge of an AI product. Crusoe's posting for a senior cloud support engineer names the time to the first token and tokens per second. [[ai_crusoe]]",
      table: { head: ["What you see", "What it means", "What to do next"],
        rows: [
          ["The first word comes late, then it flows", "A long input, or a model that thinks before it answers [[ai_otps ai_oalat]]", "Shorten the input, or cache the part that never changes [[ai_brcache]]"],
          ["The first word comes later, but the input is the same", "The cache may not be used any more, for example because the start of the input changed [[ai_oalat ai_brcache]]", "Compare the cached tokens of a fast and a slow call"],
          ["It starts soon and ends late", "A long answer [[ai_otps]]", "Ask for a shorter answer"],
          ["Same input and answer, but fewer tokens per second", "The model's side got slower [[ai_otps]]", "Pass it on, with request IDs and times"],
          ["A few calls take much longer, without an error", "The client library got a 429 or a 503 and tried again by itself [[ai_clerr]]", "Count both codes, and look at the customer's limits"],
          ["Nothing for seconds, then the whole answer at once", "The answer isn't streamed", "Stream it: the total stays the same, but the first words come sooner [[ai_cllat]]"]
        ] },
      ex: { label: "The same API last week and today, with made-up numbers",
        code: "             last week    today\ntokens in        2,100   14,800\nfirst token      0.6 s    2.9 s\ntokens out         310      320\ntotal            5.0 s    7.5 s\ntokens/second       70       70",
        note: "Tokens per second are the tokens out, divided by the total minus the first wait: 320 / (7.5 - 2.9) = 70. So the model writes as fast as before. The input is seven times as long, and nearly all of the extra time is the wait for the first token. [[ai_otps]]" },
      breaks: [
        "**The retries hide the limit.** After a 429 or a 503, the client library waits and tries again by itself. The customer sees a slow call and no error. [[ai_clerr]]",
        "**The chat gets longer with each question.** Many apps send the whole conversation again every time, so the wait for the first word grows from question to question. [[ai_clmsgs]]",
        "**A very high `max_tokens` on Bedrock.** The full value counts against the limit when a request starts, so a customer can get a 429 although the answers are short. [[ai_brburn]]"
      ],
      checks: [
        "Tokens in and tokens out of a slow call, and of one from last week. Each answer reports both, on Bedrock as `inputTokens` and `outputTokens`. [[ai_brconv]]",
        "On Bedrock, CloudWatch has `TimeToFirstToken` (only for calls that stream), `InvocationLatency`, `OutputTokenCount` and `InvocationThrottles`. [[ai_brmet ai_otps]]",
        "The request ID of a slow call, because support finds the call by it. Anthropic sends it in the header `request-id`. [[ai_clerr]]"
      ],
      q: "A customer says that the answers from your AI API have become slow. What do you check?",
      a: "First I ask since when, and for the request IDs of a few slow calls. Then I split the time into two parts. The first is the wait for the first word. It grows with the length of the input, because the model reads all of it before it answers. A model that thinks first takes longer too. The second part is the writing, and it grows with the length of the answer. So I compare four numbers with last week: tokens in, tokens out, the time to the first token, and tokens per second. If the input or the answer got longer, the customer's requests have changed. A common case is a chat that sends its whole history again with each question. If the requests are the same and fewer tokens come per second, it's on our side, and I pass it on with the request IDs. I also look for errors that nobody sees. After a 429 or a 503, the client library tries again by itself, so the customer only notices a slow call. The fix depends on the part: a shorter input, a cache for the part that never changes, or a shorter answer. If the answer isn't streamed yet, I suggest that, because then the first words come sooner.",
      basis: "know",
      short: "I split the time into two parts. The wait for the first word grows with the input, because the model reads all of it first. The writing grows with the length of the answer. So I compare tokens in, tokens out, the time to the first token and tokens per second with last week. A longer input or answer: the requests changed. Fewer tokens per second: our side. I also count 429 and 503, because the client library tries again by itself.",
      points: [
        "The wait for the first word grows with the input, and the writing with the length of the answer.",
        "Compare four numbers with last week: tokens in, tokens out, time to the first token, tokens per second.",
        "A longer input or answer means that the customer's requests changed.",
        "The same requests with fewer tokens per second means that it's the provider's side.",
        "Count 429 and 503: the client library tries again by itself, so the customer only sees a slow call."
      ],
      next: [
        { q: "What is the difference between a 429 and a 503 from an AI API?", a: "A 429 is about this customer: they went over a limit, such as tokens per minute. If the answer has the header `retry-after`, they wait that many seconds. If it happens often, they send less or ask for a higher limit. Read the text of the error too, because a 429 can also mean that the budget is used up, and then waiting doesn't help. A 503 is about the service: it has too little capacity for everybody at the moment. A higher limit doesn't change that, so try again, with a longer pause each time. Anthropic has its own number for it, 529. [[ai_brerr ai_clrate ai_clerr ai_oaerr]]" },
        { q: "The answer stops in the middle of a sentence. Why?", a: "Most likely it reached `max_tokens`, the longest answer that the request allows. The answer itself says why it ended: `max_tokens` then stands in the field `stop_reason` at Anthropic, and in `stopReason` on Bedrock. Raise the value, or ask for a shorter answer. [[ai_clstop ai_brconv]] If the connection broke instead, that field never arrives, and you look for a timeout on the way." }
      ],
      deep: [
        "**How to build an app that answers fast** is a question of its own on this site: \"Cost and latency: time to first token, caching, batching, a smaller model, and checks under load\"."
      ]
    },
    { id: "api-files", group: "api", imp: "more", title: "Files through API Gateway: the upload arrives broken",
      terms: ["content-type", "presigned-url", "lambda"],
      what: "A REST API in API Gateway treats a body as text unless you tell it which content types are binary. Without that setting, a PDF or an image gets damaged on the way to Lambda. With it, the file arrives as base64, which is a way to write bytes as text, and the function has to decode it. [[a_binary x_binflow]]",
      why: "More important: the posting for the web and mobile team of AWS Support names API Gateway, and this is a common customer problem. A question about file uploads through API Gateway has 129,000 views on Stack Overflow. No interview report asks it, though. [[z_dms x_somulti]]",
      ex: { label: "The function decodes the body before it saves the file",
        code: "import base64, boto3\ns3 = boto3.client(\"s3\")\n\ndef handler(event, context):\n    body = event[\"body\"]\n    data = base64.b64decode(body) if event[\"isBase64Encoded\"] else body.encode()\n    s3.put_object(Bucket=\"uploads-example\", Key=\"report.pdf\", Body=data)\n    return {\"statusCode\": 200, \"body\": \"saved\"}" },
      breaks: [
        "**The content type isn't on the list.** `binaryMediaTypes` needs the type that the client sends, such as `application/pdf` or `multipart/form-data`, or `*/*` for all. [[a_binary x_binset]]",
        "**The function doesn't decode.** `isBase64Encoded` is true, but the code saves the text as it is. The stored file is about a third larger, and no program opens it.",
        "**The setting was changed but not deployed.** A change to a REST API works only after a new deployment. [[a_deploy]]",
        "**The file is too big.** API Gateway takes up to 10 MB, and a Lambda call up to 6 MB, base64 included. [[a_limits l_limits]]"
      ],
      checks: [
        "Compare the size of the original and of the stored file. A third larger: it's still base64. Another size: bytes were replaced on the way.",
        "Send one small file with `curl --data-binary @test.pdf -H \"Content-Type: application/pdf\" URL`, so that the browser and its code are out of the picture."
      ],
      q: "A customer uploads PDFs through API Gateway and Lambda, and every file arrives broken. Why?",
      a: "I suspect that the file is treated as text somewhere. API Gateway expects text unless the API lists the content type as binary. A PDF isn't text, so bytes get replaced on the way, and the file is broken for good. So I check three things. First, which content type does the client send, and is it on the API's list of binary types? Second, was the API deployed again after that change? People often forget that. Third, does the function decode the body? With the setting on, the file arrives as base64, and the event says so. If the code saves it without decoding, the stored file is about a third larger, and nothing can open it. To see which case it is, I send one small file with curl and compare the sizes. And I'd ask how big the files are. API Gateway stops at 10 MB and Lambda at 6. For larger files, I'd suggest another way: the API only hands out a presigned URL, and the browser uploads straight to S3.",
      basis: "know",
      short: "I suspect that the file is treated as text on the way. API Gateway needs the content type on its list of binary types, and the API has to be deployed again after that change. Then the file arrives as base64, and the function decodes it. I'd send a small file with curl and compare sizes. For files over a few megabytes, I'd suggest a presigned URL, so that the browser uploads straight to S3.",
      points: [
        "API Gateway treats a body as text unless its content type is listed as binary.",
        "A change to a REST API needs a new deployment.",
        "The file arrives as base64, and the function has to decode it.",
        "A stored file that is a third larger was never decoded.",
        "For big files, use a presigned URL and upload straight to S3."
      ],
      next: [
        { q: "The other way round: an image from Lambda shows up as strange text in the browser. Why?",
          a: "The function has to return the image as base64 with `isBase64Encoded` set to true, and the API needs the binary type. API Gateway looks at the first type in the browser's `Accept` header, so `*/*` on the list is the safe choice. [[a_binary a_proxyint]]" },
        { q: "Why is a presigned URL better for large files?",
          a: "The file goes from the browser straight to S3, so the limits of API Gateway and Lambda don't matter. The URL is good for one object name and only until it expires, and the browser needs no AWS account. [[x_presign]]" }
      ] }
  ]);
})();
