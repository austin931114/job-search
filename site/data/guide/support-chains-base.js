// Follow-up chains for the Amazon Support Engineer II technical interviews (opening question, deeper follow-ups, short answers). Written 2026-12-23; the research note is research/43.
// AWS-only chains: VPC routing and firewalls, hybrid networks, a web request on AWS, and an EC2 instance that can't be reached.
// The general chains (URL, DNS, TCP, TLS, Linux) are in the interview guides; these sections link to them by title.
window.GUIDE = (window.GUIDE || []).concat([
  {
    "id": "sup-ch-ec2",
    "title": "Follow-up chains: an EC2 instance that can't be reached",
    "roles": ["support"],
    "topics": ["linux", "aws-core"],
    "order": 5.1,
    "from": "support-chains-base:sup-ch-ec2",
    "sub": "Five AWS chains: unreachable after a reboot, repair from a helper instance, unreachable after a change, a failed system status check, and Remote Desktop to a Windows instance.",
    "when": "40 minutes, out loud",
    "tag": "<span class=\"tag src-amazon\">Verified</span>",
    "sources": 19,
    "drill": true,
    "blocks": [
      {
        "h": "Short answer",
        "ask": "After a reboot, an instance does not answer, and its status check fails. What do you do?",
        "p": "First I read which check failed, because that decides the rest. A failed system check is the AWS host: a stop and start usually moves the instance to another host, and a reboot doesn't. A failed instance check is inside: I read the system log and the screenshot, and look for a kernel panic or a bad line in /etc/fstab. Then I repair it over the serial console, or I attach the root volume to a helper instance, fix the file and put it back.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "System check: the AWS host. Instance check: the operating system or its settings.",
          "I get the system log and the screenshot before I change anything.",
          "After patches: a kernel panic, or a line in `/etc/fstab` for a disk that is gone.",
          "One way in: the serial console, if it's allowed and a user has a password.",
          "The other: attach the root volume to a helper instance in the same zone."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**The system status check failed. What do you tell the customer?** The problem is on the AWS host, and nothing inside the instance can fix it. Often AWS moves the instance by itself. If not, a stop and start usually does. I warn them first: data on instance store volumes is lost, and the public IPv4 address changes unless they use an Elastic IP address.",
          "**The system log is empty or shows an older boot. Why, and what else can you use?** The output is buffered, so it can lag behind. On Nitro instances I ask for the latest output with `--latest`. The screenshot is a second view: it shows what is on the console right now.",
          "**You want the serial console. What must already be true for it to help?** The instance runs on the Nitro System, the account allows serial console access, and I have the IAM permission. And a Linux user has a password, because an SSH key doesn't work at that prompt.",
          "**An instance cannot be reached. How do you find what changed?** I ask, and I check CloudTrail, which keeps 90 days of management events. Then I test the usual suspects: a security group rule, a route, a network ACL, a new public IP address after a stop and start, or a new instance type whose drivers are missing.",
          "**A customer cannot connect to a Windows instance with Remote Desktop. What do you check?** First the way in: TCP port 3389 in the security group, a public IP address, a route to the internet gateway, and the status checks. Then Windows: its firewall, the Remote Desktop service and the port. Then the login: the first Administrator password is unlocked with the private key of the launch key pair."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Rebooting when the system check failed. A reboot stays on the same host. A stop and start usually moves the instance.",
        "tier": "more",
        "part": "trap"
      }
    ],
    "html": `
      <div class="card">
        <div class="callout">
          <span class="label">In one minute</span>
          <ul>
            <li>Read the status checks first. Three run on every instance. A failed system check is the AWS host: a stop and start moves the instance. A failed instance check is inside your instance: you fix it. A failed attached EBS check (StatusCheckFailed_AttachedEBS, on Nitro instances) means a volume can't complete I/O.</li>
            <li>Get the system log and the screenshot before you change anything. They show the boot messages even when SSH never starts.</li>
            <li>The serial console works without any network, but only on Nitro instances, after an admin allowed it, and with a user that has a password.</li>
            <li>With no way in, stop the instance, attach its root volume to a helper instance in the same Availability Zone, fix the file, and put the volume back under the same device name.</li>
            <li>A stop and start changes the public IPv4 address and empties instance store disks. A reboot does neither.</li>
            <li>Remote Desktop is TCP port 3389. The Windows Administrator password is made at first boot and is unlocked with the private key of the launch key pair. Fleet Manager reaches the desktop without any open inbound port.</li>
          </ul>
        </div>
        <p>Read first: <a href="interview.html?guide=linux#t-boot">Boot: from power on to login</a>, <a href="interview.html?guide=linux#t-checks">EC2 status checks: system or instance</a>, <a href="interview.html?guide=linux#t-ways">Four ways into an instance</a>, <a href="interview.html?guide=linux#t-pubkey">"Permission denied (publickey)" and a lost key</a> and <a href="interview.html?guide=linux#t-userdata">User data and cloud-init</a>. The topics are <a href="subject.html?id=boot">Boot, services and user data</a> and <a href="subject.html?id=linux-in">Get into an instance</a>.</p>
        <p class="small muted">Say the 60-second answer out loud first. Then answer each follow-up out loud before you open it.</p>
      </div>

      <div class="card" data-imp="more">
        <h3 style="margin-top:0">Unreachable after a reboot <span class="tier tier-more">More important</span></h3>
        <p class="small muted"><b>More important.</b> 5 counted reports ask about the Linux boot process and 3 about SSH failures. On EC2 the two meet in this case.</p>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>After a reboot for patches, an instance doesn't answer SSH, and its instance status check fails. What do you do?</b></p>
          <p>The failed instance check tells me the problem is inside the instance. The AWS host is fine, so waiting won't help. I look before I change anything. The system log, also called the console output, shows the kernel and systemd messages. AWS says it is most useful for kernel problems and service settings that stop an instance before its SSH daemon starts, which is exactly this case. The screenshot shows what is on the screen right now. After patching I expect one of two things: a kernel panic, because the new kernel can't mount the root disk, or emergency mode, because a line in /etc/fstab names a disk that is gone. <a href="interview.html?guide=linux#t-boot">Boot: from power on to login</a> explains both. Then I choose a way in: the serial console, or the root volume on a helper instance.</p>
        </div>
        <details class="model"><summary>Follow-up 1: "The system log is empty or shows an older boot. Why, and what else can you use?"</summary>
          <p>The output is buffered. AWS posts it shortly after a change of state, such as a start, a stop or a reboot, so it can lag behind. On Nitro instances you can ask for the latest output. Nothing is recorded while someone is connected to the serial console. The screenshot is a second view: a JPG image of the console screen right now. It is not available on bare metal instances or Graviton instances.</p>
          <pre class="exhibit">$ aws ec2 get-console-output --instance-id i-0abc --latest --output text | tail -30
$ aws ec2 get-console-screenshot --instance-id i-0abc --query ImageData --output text | base64 --decode &gt; screen.jpg</pre>
          <p>The first command prints the last 30 lines of the boot messages, where the failure usually is. The second saves the picture of the screen as screen.jpg.</p>
        </details>
        <details class="model"><summary>Follow-up 2: "You want the serial console. What must already be true for it to help?"</summary>
          <p>Several things, and they must be set up before the trouble starts. The instance must be built on the Nitro System; most bare metal types work too. Serial console access must be allowed for the account, and you need IAM permission to connect. The instance must be running. And you need a Linux user with a password, because the console asks for a password and there is no SSH key at that prompt. To choose an older kernel in GRUB from the serial console, GRUB must also be set up for it in advance.</p>
          <pre class="exhibit">$ aws ec2 get-serial-console-access-status
{
    "SerialConsoleAccessEnabled": false
}</pre>
          <p>false means that the account does not allow the serial console yet. An admin can turn it on with <code>aws ec2 enable-serial-console-access</code>, but a missing password user can't be added from outside at this point.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>instance status check</b> (AWS's test that your operating system answers on the network), <b>system log</b> (the console output: kernel and boot messages), <b>kernel panic</b> (the kernel stops because it can't go on, often because it can't mount the root disk), <b>emergency mode</b> (a minimal systemd state after a failed boot step), <b>serial console</b> (a text console of the instance that works without its network).</p>
        <p class="small muted">Sources: <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/troubleshoot-unreachable-instance.html" target="_blank" rel="noopener">AWS, troubleshoot an unreachable instance</a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-serial-console-prerequisites.html" target="_blank" rel="noopener">AWS, serial console prerequisites</a>, <a href="https://docs.aws.amazon.com/ec2/latest/instancetypes/ec2-nitro-instances.html" target="_blank" rel="noopener">AWS, instances built on Nitro</a>.</p>
      </div>

      <div class="card" data-imp="more">
        <h3 style="margin-top:0">Repair the root volume from a helper instance <span class="tier tier-more">More important</span></h3>
        <p class="small muted"><b>More important.</b> It answers the last follow-up of the boot and SSH cases (5 and 3 counted reports): what if no way in works at all?</p>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>The instance stops in emergency mode, the serial console isn't set up, and Session Manager can't connect. How do you fix the file that breaks the boot?</b></p>
          <p>I work on the disk from another machine. First I take a snapshot of the root volume, so a mistake can be undone. I stop the instance; this only works for an EBS root volume. I detach the root volume and attach it to a helper instance in the same Availability Zone, because a volume can only attach to an instance in its own zone. On the helper I mount the volume, fix the file, for example the bad line in /etc/fstab, and unmount it. Then I attach the volume back to the original instance as its root device, under the same device name as before, such as /dev/xvda or /dev/sda1, and start it.</p>
        </div>
        <details class="model"><summary>Follow-up 1: "On the helper, the mount fails. What is the usual reason?"</summary>
          <p>The helper was probably launched from the same image, so both root file systems carry the same UUID, the ID of a file system. XFS checks for file systems that are mounted twice by their UUID, and it refuses the second one. The XFS option nouuid turns off that check. AWS's own steps use <code>mount -o nouuid</code> on Amazon Linux 2 and RHEL 7 for this reason.</p>
          <pre class="exhibit">$ lsblk -f
NAME          FSTYPE  UUID                                  MOUNTPOINT
nvme0n1p1     xfs     6ae3f1b2-9c4d-4b1e-8f2a-1d3c5e7f9a0b  /
nvme1n1p1     xfs     6ae3f1b2-9c4d-4b1e-8f2a-1d3c5e7f9a0b
$ sudo mkdir -p /mnt/rescue &amp;&amp; sudo mount -o nouuid /dev/nvme1n1p1 /mnt/rescue</pre>
          <p>lsblk -f shows the attached volume and its UUID. Here it is the same as the helper's own root, which is why the plain mount failed.</p>
        </details>
        <details class="model"><summary>Follow-up 2: "Is there a tool that does this for you?"</summary>
          <p>Yes, the Systems Manager runbook AWSSupport-ExecuteEC2Rescue. It runs the EC2Rescue tool on the broken instance's volume from a helper instance, and it tries to repair common connection problems on Linux and Windows. Know what it costs before you run it: it stops the instance and makes an image first, data on instance store volumes is lost, and the public IPv4 address changes unless the instance has an Elastic IP address. It doesn't support encrypted root volumes. By default it makes a new VPC for the helper; a subnet you choose must be in the same Availability Zone and able to reach the Systems Manager endpoints.</p>
          <pre class="exhibit">$ aws ssm start-automation-execution --document-name AWSSupport-ExecuteEC2Rescue \\
    --parameters UnreachableInstanceId=i-0abc
{
    "AutomationExecutionId": "4f1c2d3e-0000-4a5b-9c8d-0123456789ab"
}
$ aws ssm get-automation-execution --automation-execution-id 4f1c2d3e-0000-4a5b-9c8d-0123456789ab \\
    --query "AutomationExecution.AutomationExecutionStatus"</pre>
          <p>The first command starts the runbook and returns its ID. The second shows whether it is still running, has succeeded or has failed.</p>
        </details>
        <details class="model"><summary>Follow-up 3: "You put the volume back, but the instance won't start from it."</summary>
          <p>Check the device name. The volume must be attached as the root device, under the exact name that the instance expects. Ask the instance for its root device name, and attach the volume under that name.</p>
          <pre class="exhibit">$ aws ec2 describe-instances --instance-ids i-0abc --query "Reservations[].Instances[].RootDeviceName" --output text
/dev/xvda
$ aws ec2 attach-volume --volume-id vol-0abc --instance-id i-0abc --device /dev/xvda</pre>
          <p>The first command prints the name the instance boots from. Use exactly that name in the second.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>root volume</b> (the disk the operating system boots from), <b>helper instance</b> (a second instance used only to repair the disk), <b>snapshot</b> (a saved copy of an EBS volume), <b>UUID</b> (the unique ID of a file system), <b>runbook</b> (a Systems Manager document that runs steps for you).</p>
        <p class="small muted">Sources: <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/TroubleshootingInstancesConnecting.html" target="_blank" rel="noopener">AWS, the steps with a temporary instance</a>, <a href="https://man7.org/linux/man-pages/man5/xfs.5.html" target="_blank" rel="noopener">xfs(5), nouuid</a>, <a href="https://docs.aws.amazon.com/systems-manager-automation-runbooks/latest/userguide/automation-awssupport-executeec2rescue.html" target="_blank" rel="noopener">AWS, AWSSupport-ExecuteEC2Rescue</a>.</p>
      </div>

      <div class="card" data-imp="less">
        <h3 style="margin-top:0">Unreachable after a change <span class="tier tier-less">Less important</span></h3>
        <p class="small muted"><b>Less important.</b> No counted report asks it in this form. But "what changed?" opens every support case, and each change below breaks an instance in its own way.</p>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>Yesterday someone changed something, and today an instance can't be reached. How do you find the change, and which changes do you suspect?</b></p>
          <p>I ask what changed, and I check it in CloudTrail, which records the API calls in the account; its event history keeps the last 90 days of management events. Then I test the usual suspects. A security group rule was removed, or the user's own IP address changed, so the rule no longer matches. A route or a network ACL changed. The instance was stopped and started, so it has a new public IPv4 address. The instance type changed, which can break the boot when drivers are missing. Or someone changed the user data script and expects it to run, but it doesn't.</p>
        </div>
        <details class="model"><summary>Follow-up 1: "How do you see who changed the security group?"</summary>
          <p>With the CloudTrail event history. I search by the group's ID. Each event shows the API call, the time and the user. lookup-events searches one Region and takes one search attribute at a time.</p>
          <pre class="exhibit">$ aws cloudtrail lookup-events --lookup-attributes AttributeKey=ResourceName,AttributeValue=sg-0abc \\
    --max-items 20 --query "Events[].[EventTime,EventName,Username]" --output text
2026-12-22T17:41:09+00:00   RevokeSecurityGroupIngress   deploy-bot</pre>
          <p>RevokeSecurityGroupIngress is the call that removes an inbound rule. The time and the user name tell you whom to ask.</p>
        </details>
        
        <details class="model"><summary>Follow-up 3: "After a change of instance type, the instance fails its status check."</summary>
          <p>Moving to a Nitro type changes two things that the operating system must support. Nitro instances need the ENA driver for their network. And their EBS volumes appear as NVMe devices, with names like /dev/nvme1n1, so a line in /etc/fstab that names /dev/xvdf no longer matches. AWS says to mount by UUID or label for this reason. The fix is to change back to the old type, install the drivers, fix fstab, and change again.</p>
          <pre class="exhibit">$ modinfo ena | head -2
filename:       /lib/modules/5.10.0-28/kernel/drivers/amazon/net/ena/ena.ko
version:        2.8.1g
$ grep -v '^#' /etc/fstab
/dev/xvdf   /data   xfs   defaults   0 2</pre>
          <p>modinfo prints the driver's details if it is installed, and an error if it is not. The fstab line uses an old device name and must change to a UUID.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>CloudTrail</b> (AWS's record of API calls: who did what, and when), <b>user data</b> (a script given to an instance at launch), <b>cloud-init</b> (the program that runs user data on Linux), <b>Nitro</b> (AWS's current hardware and hypervisor platform), <b>ENA</b> (Elastic Network Adapter, the network driver of Nitro instances), <b>NVMe</b> (the disk interface through which Nitro instances see EBS volumes).</p>
        <p class="small muted">Sources: <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events-cli.html" target="_blank" rel="noopener">AWS, CloudTrail lookup-events</a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/user-data.html" target="_blank" rel="noopener">AWS, user data</a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/resize-limitations.html" target="_blank" rel="noopener">AWS, compatibility for changing the instance type</a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-instance-addressing.html" target="_blank" rel="noopener">AWS, public IPv4 addresses</a>.</p>
      </div>

      <div class="card" data-imp="less">
        <h3 style="margin-top:0">The system status check failed <span class="tier tier-less">Less important</span></h3>
        <p class="small muted"><b>Less important.</b> <a href="interview.html?guide=linux#t-checks">EC2 status checks: system or instance</a> covers the base. Know these follow-ups, because the wrong move here loses data.</p>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>AWS shows a failed system status check on a production instance. What do you do, and what do you warn the customer about?</b></p>
          <p>A failed system check means a problem with the AWS host: its hardware, its power, its software or its network. Nothing inside the instance can fix it. Often AWS fixes it first: simplified automatic recovery is on by default for supported instances, and it moves the instance to a healthy host. The instance keeps its ID, its public, private and Elastic IP addresses, its metadata and its EBS volumes. Only the memory is lost, and the instance boots again. If recovery doesn't happen or fails, a stop and start usually puts the instance on a new host. Before that I warn the customer: data on instance store volumes is lost, and the public IPv4 address changes unless the instance has an Elastic IP address.</p>
        </div>
        <details class="model"><summary>Follow-up 1: "Why a stop and start, and not a reboot?"</summary>
          <p>A reboot is like restarting the operating system. The instance keeps its addresses and its instance store data, so it stays where it is, on the broken host. A stop and start of an EBS-backed instance usually moves it to new hardware. That is also why the public address changes: a stopped instance gives its public IPv4 address back to AWS's pool.</p>
          <pre class="exhibit">$ aws ec2 describe-instance-status --instance-ids i-0abc \\
    --query "InstanceStatuses[].[SystemStatus.Status,InstanceStatus.Status]" --output text
impaired   ok</pre>
          <p>The first word is the system check, the second the instance check. impaired and ok point to the host, not to your operating system.</p>
        </details>
        <details class="model"><summary>Follow-up 2: "How do you know whether automatic recovery already ran?"</summary>
          <p>AWS sends an event to the AWS Health Dashboard, AWS_EC2_SIMPLIFIED_AUTO_RECOVERY_SUCCESS or AWS_EC2_SIMPLIFIED_AUTO_RECOVERY_FAILURE. Inside the instance, recovery looks like an unplanned reboot: the uptime starts again from zero. Simplified automatic recovery does not cover metal sizes or instances that attach instance store volumes at launch. A CloudWatch alarm with a recover action can cover more of them, but then the instance store data is lost.</p>
          <pre class="exhibit">$ uptime
 09:52:14 up 6 min,  1 user,  load average: 0.08, 0.10, 0.04</pre>
          <p>Up for only 6 minutes, soon after the failed check, means the instance was recovered or restarted.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>system status check</b> (AWS's test of the host under your instance), <b>simplified automatic recovery</b> (AWS moves the instance to a healthy host by itself), <b>instance store</b> (disks inside the host, whose data is lost when the instance stops), <b>EBS-backed</b> (the root disk is an EBS volume, which survives a stop), <b>Elastic IP address</b> (a public address that stays with your account).</p>
        <p class="small muted">Sources: <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-recover.html" target="_blank" rel="noopener">AWS, automatic instance recovery</a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-reboot.html" target="_blank" rel="noopener">AWS, reboot</a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-instance-addressing.html" target="_blank" rel="noopener">AWS, public IPv4 addresses</a>.</p>
      </div>

      <div class="card" data-imp="less">
        <h3 style="margin-top:0">Remote Desktop to a Windows instance fails <span class="tier tier-less">Less important</span></h3>
        <p class="small muted"><b>Less important.</b> The question bank has 2 sources for it, an older report and a compiled list. The reports are short summaries, so a low count does not show that a topic is untested, and Windows instances come up in every support area.</p>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>A customer can't connect with Remote Desktop to a Windows instance on EC2. Walk me through it.</b></p>
          <p>First I split the problem in two: can the client reach the instance, and can the user log in? Remote Desktop, or RDP, uses TCP port 3389. For the way in, I check the same things as for SSH. The security group needs an inbound rule for TCP 3389 from the customer's address. The instance needs a public IPv4 address or an Elastic IP address, and the subnet's route table needs a route to an internet gateway. The network ACL must allow 3389 in and the reply ports out. And the instance must have passed its status checks; a new instance needs a few minutes. Then Windows itself: Windows Firewall must not block RDP, the Remote Desktop service must run, remote connections must be allowed, and the port must still be 3389. For the login, the first Administrator password comes from AWS, and you unlock it with the private key of the key pair used at launch.</p>
        </div>
        <details class="model"><summary>Follow-up 1: "The customer has no password yet: in the console, Get password returns nothing. Why?"</summary>
          <p>Windows makes that password at boot, through EC2Launch on Windows Server 2016 and later, or the older EC2Config service. This usually happens only the first time an instance is launched. It can take a few minutes, and until then the answer is empty. AWS recommends waiting up to 15 minutes after launch. The password is encrypted with the key pair chosen at launch, so only that private key can unlock it. For images that use EC2Config, a rebundled image makes no password unless Ec2SetPassword was turned on before bundling.</p>
          <pre class="exhibit">$ aws ec2 get-password-data --instance-id i-0abc --priv-launch-key my-key.pem
{
    "InstanceId": "i-0abc",
    "Timestamp": "2026-12-23T09:40:12+00:00",
    "PasswordData": ""
}</pre>
          <p>An empty PasswordData means that no password is ready yet. Wait and run it again. With <code>--priv-launch-key</code>, the CLI unlocks the password and prints it in plain text, so keep that output private.</p>
        </details>
        <details class="model"><summary>Follow-up 2: "The security group, the route and the network ACL are right, and RDP still times out. What now?"</summary>
          <p>Then I suspect Windows itself: Windows Firewall, the Remote Desktop service, or a changed RDP port. AWS recommends turning off Windows Firewall and controlling access with security group rules instead. The runbook AWSSupport-TroubleshootRDP reads and changes these settings for you: the RDP port, Network Level Authentication, the Windows Firewall profiles and the Remote Desktop service. By default it only reads and reports them. That needs an instance that Systems Manager manages. On any other Windows instance, the runbook can only repair offline: it runs only with Action=FixAll and AllowOffline=true. Then it stops the instance, makes an image, restores the RDP defaults and turns off Windows Firewall, so warn the customer about the stop first. If that fails too, the last way is a helper instance that edits the registry on the root volume.</p>
          <pre class="exhibit">$ aws ssm start-automation-execution --document-name "AWSSupport-TroubleshootRDP" \\
    --parameters "InstanceId=i-0abc, Action=Custom"
$ aws ssm start-automation-execution --document-name "AWSSupport-TroubleshootRDP" \\
    --parameters "InstanceId=i-0abc, Action=Custom, Firewall=Disable"
$ aws ssm start-automation-execution --document-name "AWSSupport-TroubleshootRDP" \\
    --parameters "InstanceId=i-0abc, Action=FixAll, AllowOffline=true"</pre>
          <p>The first run only reports the current settings, in the Outputs of the run. The second turns off the Windows Firewall profiles. Run it only after you are sure the security group limits who can connect. The third is for an instance without Systems Manager: it stops the instance and makes an image first.</p>
        </details>
        <details class="model"><summary>Follow-up 3: "Can you reach the desktop without opening port 3389 at all?"</summary>
          <p>Yes, in two ways, both through Systems Manager. The instance must be a managed node: SSM Agent runs on it, it has an instance role with Systems Manager permissions, and it can reach the Systems Manager endpoints on outbound port 443. Fleet Manager Remote Desktop opens the desktop in the Systems Manager console. AWS says you don't need to open any inbound ports for it. You log in with a Windows user and password, the key pair, or IAM Identity Center, and a connection ends after 60 minutes by default, or after 10 idle minutes. The second way is a Session Manager port forwarding session from your own computer. Then the RDP client connects to localhost.</p>
          <pre class="exhibit">$ aws ssm start-session --target i-0abc --document-name AWS-StartPortForwardingSession \\
    --parameters '{"portNumber":["3389"], "localPortNumber":["56789"]}'</pre>
          <p>Leave it running, and point the RDP client at localhost:56789. The traffic goes through Session Manager, so the security group needs no inbound rule for 3389.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>RDP</b> (Remote Desktop Protocol, the Windows remote screen, on TCP port 3389), <b>EC2Launch</b> (the AWS agent that sets up a Windows instance at boot, including its first password), <b>key pair</b> (the public key AWS keeps and the private key file you keep; on Windows it unlocks the first password), <b>Windows Firewall</b> (the firewall inside Windows, separate from the security group), <b>managed node</b> (an instance that Systems Manager can control through SSM Agent), <b>port forwarding</b> (sending a port on your computer to a port on the instance through a tunnel).</p>
        <p class="small muted">Sources: <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/troubleshoot-connect-windows-instance.html" target="_blank" rel="noopener">AWS, troubleshoot connecting to a Windows instance</a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/connect-rdp.html" target="_blank" rel="noopener">AWS, connect with an RDP client</a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_GetPasswordData.html" target="_blank" rel="noopener">AWS, GetPasswordData</a>, <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/fleet-manager-remote-desktop-connections.html" target="_blank" rel="noopener">AWS, Fleet Manager Remote Desktop</a>, <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager-working-with-sessions-start.html" target="_blank" rel="noopener">AWS, Session Manager port forwarding</a>, <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager-prerequisites.html" target="_blank" rel="noopener">AWS, Session Manager prerequisites</a>,<a href="https://docs.aws.amazon.com/vpc/latest/userguide/custom-network-acl.html" target="_blank" rel="noopener">AWS, network ACL rules and ephemeral ports</a>.</p>
      </div>
    `
  }
]);
