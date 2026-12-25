// Networking interview guide, part 1: the title, and every source it cites. Each page here was opened and checked on 2026-12-22.
// Load this file before the other network-*.js files. In the texts, [[key]] points to one of these sources.
window.INTERVIEW = window.INTERVIEW || {};
window.INTERVIEW.network = {
  id: "network",
  roles: ["support", "devops"],
  topic: "netdeep",
  name: "Networking",
  title: "Networking for the technical interview",
  checked: "2026-12-22",
  sources: {
    "b-chrome154": { t: "Chrome 154: asks before it opens an http page", u: "https://developer.chrome.com/release-notes/154" },
    "b-firefox136": { t: "Firefox 136: tries https first", u: "https://www.firefox.com/en-US/firefox/136.0/releasenotes/" },
    "rfc-1123": { t: "RFC 1123: Requirements for Internet Hosts, Application and Support", u: "https://www.rfc-editor.org/rfc/rfc1123.html" },
    "acm-acm-concepts": { t: "ACM: AWS Certificate Manager concepts", u: "https://docs.aws.amazon.com/acm/latest/userguide/acm-concepts.html" },
    "acm-dns-validation": { t: "ACM: AWS Certificate Manager DNS validation", u: "https://docs.aws.amazon.com/acm/latest/userguide/dns-validation.html" },
    "acm-email-to-dns-migration": { t: "ACM: Migrating from email to DNS validation", u: "https://docs.aws.amazon.com/acm/latest/userguide/email-to-dns-migration.html" },
    "acm-managed-renewal": { t: "ACM: Managed certificate renewal in AWS Certificate Manager", u: "https://docs.aws.amazon.com/acm/latest/userguide/managed-renewal.html" },
    "acm-troubleshooting-renewal": { t: "ACM: Troubleshoot managed certificate renewal", u: "https://docs.aws.amazon.com/acm/latest/userguide/troubleshooting-renewal.html" },
    "alb-application-load-balancers": { t: "ALB: Application Load Balancers", u: "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/application-load-balancers.html" },
    "alb-check-target-health": {
      t: "ALB: Check the health of your Application Load Balancer targets",
      u: "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/check-target-health.html"
    },
    "alb-edit-load-balancer-attributes": {
      t: "ALB: Edit attributes for your Application Load Balancer",
      u: "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-load-balancer-attributes.html"
    },
    "alb-edit-target-group-attributes": {
      t: "ALB: Edit target group attributes for your Application Load Balancer",
      u: "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-target-group-attributes.html"
    },
    "alb-https-listener-certificates": {
      t: "ALB: SSL certificates for your Application Load Balancer",
      u: "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/https-listener-certificates.html"
    },
    "alb-introduction": { t: "ALB: What is an Application Load Balancer?", u: "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/introduction.html" },
    "alb-lambda-functions": {
      t: "ALB: Use Lambda functions as targets of an Application Load Balancer",
      u: "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/lambda-functions.html"
    },
    "alb-load-balancer-access-logs": {
      t: "ALB: Access logs for your Application Load Balancer",
      u: "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-access-logs.html"
    },
    "alb-load-balancer-cloudwatch-logs": {
      t: "ALB: CloudWatch Logs for your Application Load Balancer",
      u: "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-cloudwatch-logs.html"
    },
    "alb-load-balancer-cloudwatch-metrics": {
      t: "ALB: CloudWatch metrics for your Application Load Balancer",
      u: "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-cloudwatch-metrics.html"
    },
    "alb-load-balancer-health-check-logs": { t: "ALB: Health check logs", u: "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-health-check-logs.html" },
    "alb-load-balancer-listeners": {
      t: "ALB: Listeners for your Application Load Balancers",
      u: "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-listeners.html"
    },
    "alb-load-balancer-troubleshooting": {
      t: "ALB: Troubleshoot your Application Load Balancers",
      u: "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-troubleshooting.html"
    },
    "alb-rule-action-types": { t: "ALB: Action types for listener rules", u: "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/rule-action-types.html" },
    "alb-target-group-health-checks": {
      t: "ALB: Health checks for Application Load Balancer target groups",
      u: "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html"
    },
    "alb-target-group-register-targets": {
      t: "ALB: Register targets with your Application Load Balancer target group",
      u: "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-register-targets.html"
    },
    "alb-x-forwarded-headers": {
      t: "ALB: HTTP headers and Application Load Balancers",
      u: "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/x-forwarded-headers.html"
    },
    "amazoncloudwatch-logs-cwl-analyzelogdata-discoverable-fields": {
      t: "CloudWatch: Supported logs and discovered fields",
      u: "https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_AnalyzeLogData-discoverable-fields.html"
    },
    "amazoncloudwatch-monitoring-cloudwatch-infrastructureperformance-how-it-works": {
      t: "CloudWatch: How Infrastructure Performance works",
      u: "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-InfrastructurePerformance-How-It-Works.html"
    },
    "amazoncloudwatch-monitoring-cloudwatch-network-monitoring-sections": {
      t: "CloudWatch: Network Monitoring",
      u: "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Network-Monitoring-Sections.html"
    },
    "amazoncloudwatch-monitoring-cloudwatch-networkflowmonitor-what-is-networkflowmonitor": {
      t: "CloudWatch: What is Network Flow Monitor?",
      u: "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-NetworkFlowMonitor-What-is-NetworkFlowMonitor.html"
    },
    "amazonecr-userguide-vpc-endpoints": { t: "ECR: Amazon ECR interface VPC endpoints (AWS PrivateLink)", u: "https://docs.aws.amazon.com/AmazonECR/latest/userguide/vpc-endpoints.html" },
    "amazonecs-developerguide-resource-initialization-error": {
      t: "ECS: Troubleshooting Amazon ECS ResourceInitializationError errors",
      u: "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/resource-initialization-error.html"
    },
    "amazonecs-developerguide-task-cannot-pull-image": {
      t: "ECS: CannotPullContainer task errors in Amazon ECS",
      u: "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_cannot_pull_image.html"
    },
    "amazonecs-developerguide-task-iam-roles": { t: "ECS: Amazon ECS task IAM role", u: "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-iam-roles.html" },
    "amazonecs-developerguide-task-networking-awsvpc": {
      t: "ECS: Allocate a network interface for an Amazon ECS task",
      u: "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-networking-awsvpc.html"
    },
    "amazonecs-developerguide-troubleshoot-service-load-balancers": {
      t: "ECS: Troubleshooting service load balancers in Amazon ECS",
      u: "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/troubleshoot-service-load-balancers.html"
    },
    "amazons3-api-api-copyobject": { t: "S3 API: CopyObject", u: "https://docs.aws.amazon.com/AmazonS3/latest/API/API_CopyObject.html" },
    "amazons3-api-api-error": { t: "S3 API: Error", u: "https://docs.aws.amazon.com/AmazonS3/latest/API/API_Error.html" },
    "amazons3-api-api-getobject": { t: "S3 API: GetObject", u: "https://docs.aws.amazon.com/AmazonS3/latest/API/API_GetObject.html" },
    "apigw-api-gateway-execution-service-limits-table": {
      t: "API Gateway: Quotas for configuring and running a REST API in API Gateway",
      u: "https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-execution-service-limits-table.html"
    },
    "apigw-api-gateway-metrics-and-dimensions": {
      t: "API Gateway: Amazon API Gateway dimensions and metrics",
      u: "https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-metrics-and-dimensions.html"
    },
    "apigw-api-gateway-request-throttling": {
      t: "API Gateway: Throttle requests to your REST APIs for better throughput in API Gateway",
      u: "https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-request-throttling.html"
    },
    "apigw-apigateway-execution-service-websocket-limits-table": {
      t: "API Gateway: Quotas for configuring and running a WebSocket in API Gateway",
      u: "https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-execution-service-websocket-limits-table.html"
    },
    "apigw-apigateway-private-apis": {
      t: "API Gateway: Private REST APIs in API Gateway",
      u: "https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-private-apis.html"
    },
    "apigw-apigateway-regional-api-custom-domain-create": {
      t: "API Gateway: Set up a Regional custom domain name in API Gateway",
      u: "https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-regional-api-custom-domain-create.html"
    },
    "apigw-apigateway-vpc-links-v2": {
      t: "API Gateway: Set up VPC links V2 in API Gateway",
      u: "https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-vpc-links-v2.html"
    },
    "apigw-how-to-cors": { t: "API Gateway: CORS for REST APIs in API Gateway", u: "https://docs.aws.amazon.com/apigateway/latest/developerguide/how-to-cors.html" },
    "apigw-set-up-lambda-proxy-integrations": {
      t: "API Gateway: Lambda proxy integrations in API Gateway",
      u: "https://docs.aws.amazon.com/apigateway/latest/developerguide/set-up-lambda-proxy-integrations.html"
    },
    "apigw-supported-gateway-response-types": {
      t: "API Gateway: Gateway response types for API Gateway",
      u: "https://docs.aws.amazon.com/apigateway/latest/developerguide/supported-gateway-response-types.html"
    },
    "aws-autoscaling-ec2-userguide-as-enter-exit-standby": {
      t: "AWS: Temporarily remove instances from your Auto Scaling group",
      u: "https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-enter-exit-standby.html"
    },
    "aws-autoscaling-ec2-userguide-attach-load-balancer-asg": {
      t: "AWS: Attach an Elastic Load Balancing load balancer to your Auto Scaling group",
      u: "https://docs.aws.amazon.com/autoscaling/ec2/userguide/attach-load-balancer-asg.html"
    },
    "aws-autoscaling-ec2-userguide-health-check-grace-period": {
      t: "AWS: Set the health check grace period for an Auto Scaling group",
      u: "https://docs.aws.amazon.com/autoscaling/ec2/userguide/health-check-grace-period.html"
    },
    "aws-autoscaling-ec2-userguide-ts-as-healthchecks": {
      t: "AWS: Troubleshoot unhealthy instances in Amazon EC2 Auto Scaling",
      u: "https://docs.aws.amazon.com/autoscaling/ec2/userguide/ts-as-healthchecks.html"
    },
    "aws-linux-al2023-ug-amzn2-al2023-ami": {
      t: "AWS: Comparing packages installed on Amazon Linux 2 and Amazon Linux 2023 AMIs",
      u: "https://docs.aws.amazon.com/linux/al2023/ug/amzn2-al2023-ami.html"
    },
    "awssimplequeueservice-apireference-api-sendmessagebatch": { t: "AWS: SendMessageBatch", u: "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/APIReference/API_SendMessageBatch.html" },
    "awssupport-user-fault-tolerance-checks": { t: "AWS: Fault tolerance", u: "https://docs.aws.amazon.com/awssupport/latest/user/fault-tolerance-checks.html" },
    "awssupport-user-trusted-advisor": { t: "AWS: AWS Trusted Advisor", u: "https://docs.aws.amazon.com/awssupport/latest/user/trusted-advisor.html" },
    "cf-cloudfront-limits": { t: "CloudFront: Quotas", u: "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cloudfront-limits.html" },
    "cf-cnames-and-https-requirements": {
      t: "CloudFront: Requirements for using SSL/TLS certificates with CloudFront",
      u: "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cnames-and-https-requirements.html"
    },
    "cf-downloaddistvaluesorigin": { t: "CloudFront: Origin settings", u: "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/DownloadDistValuesOrigin.html" },
    "cf-expiration": {
      t: "CloudFront: Manage how long content stays in the cache (expiration)",
      u: "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html"
    },
    "cf-howcloudfrontworks": {
      t: "CloudFront: How CloudFront delivers content",
      u: "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/HowCloudFrontWorks.html"
    },
    "cf-http-403-permission-denied": {
      t: "CloudFront: HTTP 403 status code (Permission Denied)",
      u: "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/http-403-permission-denied.html"
    },
    "cf-http-502-bad-gateway": {
      t: "CloudFront: HTTP 502 status code (Bad Gateway)",
      u: "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/http-502-bad-gateway.html"
    },
    "cf-http-504-gateway-timeout": {
      t: "CloudFront: HTTP 504 status code (Gateway Timeout)",
      u: "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/http-504-gateway-timeout.html"
    },
    "cf-invalidation": { t: "CloudFront: Invalidate files to remove content", u: "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Invalidation.html" },
    "cf-private-content-vpc-origins": {
      t: "CloudFront: Restrict access with VPC origins",
      u: "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-vpc-origins.html"
    },
    "cf-requestandresponsebehaviorcustomorigin": {
      t: "CloudFront: Request and response behavior for custom origins",
      u: "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/RequestAndResponseBehaviorCustomOrigin.html"
    },
    "cf-understanding-the-cache-key": {
      t: "CloudFront: Understand the cache key",
      u: "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/understanding-the-cache-key.html"
    },
    "cf-updatingexistingobjects": {
      t: "CloudFront: Use file versioning to update or remove content with a CloudFront distribution",
      u: "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/UpdatingExistingObjects.html"
    },
    "cfn-stack-failure-options": {
      t: "CloudFormation: Choose how to handle failures when provisioning resources",
      u: "https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stack-failure-options.html"
    },
    "cfn-troubleshooting": { t: "CloudFormation: Troubleshooting CloudFormation", u: "https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/troubleshooting.html" },
    "cfn-using-cfn-stack-drift": {
      t: "CloudFormation: Detect unmanaged configuration changes to stacks and resources with drift detection",
      u: "https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html"
    },
    "cfn-using-cfn-updating-stacks-continueupdaterollback": {
      t: "CloudFormation: Continue rolling back an update",
      u: "https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-continueupdaterollback.html"
    },
    "cli-reference-configure-list": { t: "AWS CLI: list", u: "https://docs.aws.amazon.com/cli/latest/reference/configure/list.html" },
    "cli-reference-ec2-describe-network-interfaces": { t: "AWS CLI: describe-network-interfaces", u: "https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-network-interfaces.html" },
    "cli-reference-ec2-describe-vpn-connections": { t: "AWS CLI: describe-vpn-connections", u: "https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-vpn-connections.html" },
    "cli-reference-s3-ls": { t: "AWS CLI: ls", u: "https://docs.aws.amazon.com/cli/latest/reference/s3/ls.html" },
    "codedeploy-userguide-codedeploy-agent": { t: "CodeDeploy: Working with the CodeDeploy agent", u: "https://docs.aws.amazon.com/codedeploy/latest/userguide/codedeploy-agent.html" },
    "codedeploy-userguide-deployments-rollback-and-redeploy": {
      t: "CodeDeploy: Redeploy and roll back a deployment with CodeDeploy",
      u: "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html"
    },
    "codedeploy-userguide-troubleshooting-deployments": {
      t: "CodeDeploy: Troubleshoot EC2/On-Premises deployment issues",
      u: "https://docs.aws.amazon.com/codedeploy/latest/userguide/troubleshooting-deployments.html"
    },
    "codedeploy-userguide-vpc-endpoints": {
      t: "CodeDeploy: Use CodeDeploy with Amazon Virtual Private Cloud",
      u: "https://docs.aws.amazon.com/codedeploy/latest/userguide/vpc-endpoints.html"
    },
    "cvpn-ad-group-auth-rules": {
      t: "Client VPN: Troubleshooting AWS Client VPN: Authorization rules for Active Directory groups not working as expected",
      u: "https://docs.aws.amazon.com/vpn/latest/clientvpn-admin/ad-group-auth-rules.html"
    },
    "cvpn-client-cannot-connect": {
      t: "Client VPN: Troubleshooting AWS Client VPN: Client software returns a TLS error when trying to connect to Client VPN",
      u: "https://docs.aws.amazon.com/vpn/latest/clientvpn-admin/client-cannot-connect.html"
    },
    "cvpn-cvpn-tgw": { t: "Client VPN: Transit Gateway integration with Client VPN", u: "https://docs.aws.amazon.com/vpn/latest/clientvpn-admin/cvpn-tgw.html" },
    "cvpn-cvpn-working-routes": { t: "Client VPN: AWS Client VPN routes", u: "https://docs.aws.amazon.com/vpn/latest/clientvpn-admin/cvpn-working-routes.html" },
    "cvpn-cvpn-working-rules": { t: "Client VPN: AWS Client VPN authorization rules", u: "https://docs.aws.amazon.com/vpn/latest/clientvpn-admin/cvpn-working-rules.html" },
    "cvpn-how-it-works": { t: "Client VPN: How AWS Client VPN works", u: "https://docs.aws.amazon.com/vpn/latest/clientvpn-admin/how-it-works.html" },
    "cvpn-intermittent-access": {
      t: "Client VPN: Troubleshooting AWS Client VPN: Access to a peered VPC, Amazon S3, or the internet is intermittent",
      u: "https://docs.aws.amazon.com/vpn/latest/clientvpn-admin/intermittent-access.html"
    },
    "cvpn-no-internet-access": {
      t: "Client VPN: Troubleshooting AWS Client VPN: Clients can't access a peered VPC, Amazon S3, or the internet",
      u: "https://docs.aws.amazon.com/vpn/latest/clientvpn-admin/no-internet-access.html"
    },
    "cvpn-split-tunnel-vpn": { t: "Client VPN: Split-tunnel on AWS Client VPN endpoints", u: "https://docs.aws.amazon.com/vpn/latest/clientvpn-admin/split-tunnel-vpn.html" },
    "cvpn-what-is": { t: "Client VPN: What is AWS Client VPN?", u: "https://docs.aws.amazon.com/vpn/latest/clientvpn-admin/what-is.html" },
    "dx-allowed-to-prefixes": {
      t: "Direct Connect: Allowed prefixes interactions for Direct Connect gateways",
      u: "https://docs.aws.amazon.com/directconnect/latest/UserGuide/allowed-to-prefixes.html"
    },
    "dx-encryption-in-transit": {
      t: "Direct Connect: Encryption in AWS Direct Connect",
      u: "https://docs.aws.amazon.com/directconnect/latest/UserGuide/encryption-in-transit.html"
    },
    "dx-limits": { t: "Direct Connect: Direct Connect quotas", u: "https://docs.aws.amazon.com/directconnect/latest/UserGuide/limits.html" },
    "dx-prefix-controls": {
      t: "Direct Connect: Inbound prefix controls for Direct Connect",
      u: "https://docs.aws.amazon.com/directconnect/latest/UserGuide/prefix-controls.html"
    },
    "dx-ts-routing": { t: "Direct Connect: Troubleshoot routing issues", u: "https://docs.aws.amazon.com/directconnect/latest/UserGuide/ts-routing.html" },
    "dx-welcome": { t: "Direct Connect: What is Direct Connect?", u: "https://docs.aws.amazon.com/directconnect/latest/UserGuide/Welcome.html" },
    "dx-workingwithvirtualinterfaces": {
      t: "Direct Connect: Direct Connect virtual interfaces and hosted virtual interfaces",
      u: "https://docs.aws.amazon.com/directconnect/latest/UserGuide/WorkingWithVirtualInterfaces.html"
    },
    "ec2-amis": { t: "EC2: Amazon Machine Images in Amazon EC2", u: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/AMIs.html" },
    "ec2-configure-ec2-ntp": {
      t: "EC2: Set the time reference on your EC2 instance to use the local Amazon Time Sync Service",
      u: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configure-ec2-ntp.html"
    },
    "ec2-configuring-imds-existing-instances": {
      t: "EC2: Modify instance metadata options for existing instances",
      u: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-IMDS-existing-instances.html"
    },
    "ec2-configuring-instance-metadata-options": {
      t: "EC2: Configure the Instance Metadata Service options",
      u: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-instance-metadata-options.html"
    },
    "ec2-connect-with-ec2-instance-connect-endpoint": {
      t: "EC2: Connect to your instances using a private IP address and EC2 Instance Connect Endpoint",
      u: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/connect-with-ec2-instance-connect-endpoint.html"
    },
    "ec2-ec2-instance-network-bandwidth": { t: "EC2: Amazon EC2 instance network bandwidth", u: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-network-bandwidth.html" },
    "ec2-ec2-serial-console": { t: "EC2: EC2 Serial Console for instances", u: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-serial-console.html" },
    "ec2-elastic-ip-addresses-eip": { t: "EC2: Elastic IP addresses", u: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/elastic-ip-addresses-eip.html" },
    "ec2-ena-express": { t: "EC2: ENA Express", u: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ena-express.html" },
    "ec2-resource-limits": { t: "EC2: service quotas, with the block of port 25", u: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-resource-limits.html" },
    "ec2-instancedata-data-retrieval": {
      t: "EC2: Access instance metadata for an EC2 instance",
      u: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instancedata-data-retrieval.html"
    },
    "ec2-monitoring-network-performance-ena": {
      t: "EC2: Monitor network performance for ENA settings on your EC2 instance",
      u: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/monitoring-network-performance-ena.html"
    },
    "ec2-network-mtu": {
      t: "EC2: Network maximum transmission unit (MTU) for your EC2 instance",
      u: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/network_mtu.html"
    },
    "ec2-security-group-connection-tracking": {
      t: "EC2: Amazon EC2 security group connection tracking",
      u: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-connection-tracking.html"
    },
    "ec2-security-group-rules-reference": {
      t: "EC2: Security group rules for different use cases",
      u: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-rules-reference.html"
    },
    "ec2-set-time": {
      t: "EC2: Precision clock and time synchronization on your EC2 instance",
      u: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/set-time.html"
    },
    "ec2-troubleshoot-connect-windows-instance": {
      t: "EC2: Troubleshoot issues connecting to your Amazon EC2 Windows instance",
      u: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/troubleshoot-connect-windows-instance.html"
    },
    "ec2-troubleshootinginstances": {
      t: "EC2: Troubleshoot Amazon EC2 Linux instances with failed status checks",
      u: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/TroubleshootingInstances.html"
    },
    "ec2-troubleshootinginstancesconnecting": {
      t: "EC2: Troubleshoot issues connecting to your Amazon EC2 Linux instance",
      u: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/TroubleshootingInstancesConnecting.html"
    },
    "ec2-user-data": {
      t: "EC2: Run commands when you launch an EC2 instance with user data input",
      u: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/user-data.html"
    },
    "ec2-using-eni": { t: "EC2: Elastic network interfaces", u: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-eni.html" },
    "ec2-using-instance-addressing": { t: "EC2: Amazon EC2 instance IP addressing", u: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-instance-addressing.html" },
    "eks-userguide-cni-increase-ip-addresses": {
      t: "EKS: Assign more IP addresses to Amazon EKS nodes with prefixes",
      u: "https://docs.aws.amazon.com/eks/latest/userguide/cni-increase-ip-addresses.html"
    },
    "eks-userguide-troubleshooting": { t: "EKS: Troubleshoot problems with Amazon EKS clusters and nodes", u: "https://docs.aws.amazon.com/eks/latest/userguide/troubleshooting.html" },
    "elasticbeanstalk-dg-troubleshooting": {
      t: "Elastic Beanstalk: Troubleshooting your Elastic Beanstalk environment",
      u: "https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/troubleshooting.html"
    },
    "elb-how-elastic-load-balancing-works": {
      t: "Elastic Load Balancing: How Elastic Load Balancing works",
      u: "https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html"
    },
    "general-gr-aws-service-limits": { t: "AWS service endpoints: AWS service quotas", u: "https://docs.aws.amazon.com/general/latest/gr/aws_service_limits.html" },
    "general-gr-codedeploy": { t: "AWS service endpoints: AWS CodeDeploy endpoints and quotas", u: "https://docs.aws.amazon.com/general/latest/gr/codedeploy.html" },
    "global-accelerator-dg-introduction-how-it-works": {
      t: "Global Accelerator: How AWS Global Accelerator works",
      u: "https://docs.aws.amazon.com/global-accelerator/latest/dg/introduction-how-it-works.html"
    },
    "global-accelerator-dg-what-is-global-accelerator": {
      t: "Global Accelerator: What is AWS Global Accelerator?",
      u: "https://docs.aws.amazon.com/global-accelerator/latest/dg/what-is-global-accelerator.html"
    },
    "global-infrastructure-regions-az-ids": { t: "AWS Regions and zones: AZ IDs", u: "https://docs.aws.amazon.com/global-infrastructure/latest/regions/az-ids.html" },
    "gwlb-introduction": { t: "GWLB: What is a Gateway Load Balancer?", u: "https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/introduction.html" },
    "health-ug-what-is-aws-health": { t: "AWS Health: What is AWS Health?", u: "https://docs.aws.amazon.com/health/latest/ug/what-is-aws-health.html" },
    "iam-reference-sigv-troubleshooting": {
      t: "IAM: Troubleshoot Signature Version 4 signing for AWS API requests",
      u: "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_sigv-troubleshooting.html"
    },
    "iam-troubleshoot-access-denied": { t: "IAM: Troubleshoot access denied error messages", u: "https://docs.aws.amazon.com/IAM/latest/UserGuide/troubleshoot_access-denied.html" },
    "kms-developerguide-kms-cryptography": { t: "AWS KMS: AWS KMS cryptography essentials", u: "https://docs.aws.amazon.com/kms/latest/developerguide/kms-cryptography.html" },
    "lam-best-practices": { t: "Lambda: Best practices for working with AWS Lambda Event Functions", u: "https://docs.aws.amazon.com/lambda/latest/dg/best-practices.html" },
    "lam-configuration-timeout": { t: "Lambda: Configure Lambda Event Function timeout", u: "https://docs.aws.amazon.com/lambda/latest/dg/configuration-timeout.html" },
    "lam-configuration-vpc": {
      t: "Lambda: Giving Lambda Event Functions access to resources in an Amazon VPC",
      u: "https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc.html"
    },
    "lam-configuration-vpc-internet": {
      t: "Lambda: Enable internet access for VPC-connected Lambda Event Functions",
      u: "https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc-internet.html"
    },
    "lam-gettingstarted-limits": { t: "Lambda: Lambda quotas", u: "https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html" },
    "lam-invocation-retries": { t: "Lambda: Understanding retry behavior in Lambda Event Functions", u: "https://docs.aws.amazon.com/lambda/latest/dg/invocation-retries.html" },
    "lam-lambda-concurrency": { t: "Lambda: Understanding Lambda Event Function scaling", u: "https://docs.aws.amazon.com/lambda/latest/dg/lambda-concurrency.html" },
    "lam-lambda-runtime-environment": {
      t: "Lambda: Understanding the Lambda execution environment lifecycle",
      u: "https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtime-environment.html"
    },
    "lam-services-apigateway-errors": { t: "Lambda: Handling Lambda errors with an API Gateway API", u: "https://docs.aws.amazon.com/lambda/latest/dg/services-apigateway-errors.html" },
    "lam-troubleshooting-networking": { t: "Lambda: Troubleshoot networking issues in Lambda", u: "https://docs.aws.amazon.com/lambda/latest/dg/troubleshooting-networking.html" },
    "man-acm198": {
      t: "AWS announcement: ACM certificates are valid for 198 days (February 2026)",
      u: "https://aws.amazon.com/about-aws/whats-new/2026/02/aws-certificate-manager-updates-default/"
    },
    "man-acmemail": {
      t: "AWS Security Blog: ACM ends email validation in 2027",
      u: "https://aws.amazon.com/blogs/security/aws-certificate-manager-will-discontinue-email-validation-to-prove-domain-validation-for-certificates/"
    },
    "man-acmhistory": { t: "ACM: document history", u: "https://docs.aws.amazon.com/acm/latest/userguide/dochistory.html" },
    "man-cabsc081": { t: "CA/Browser Forum ballot SC-081v3: shorter certificate lifetimes (April 11, 2025)", u: "https://cabforum.org/2025/04/11/ballot-sc081v3-introduce-schedule-of-reducing-validity-and-data-reuse-periods/" },
    "man-opensslnews": { t: "OpenSSL NEWS: OpenSSL 3.5 offers X25519MLKEM768 as a default key share", u: "https://raw.githubusercontent.com/openssl/openssl/master/NEWS.md" },
    "man-applepq": { t: "Apple Support: X25519MLKEM768 in TLS 1.3 on iOS 26 and macOS Tahoe 26", u: "https://support.apple.com/en-us/122756" },
    "man-applecell": { t: "Apple: mobile data for each app", u: "https://support.apple.com/en-us/109323" },
    "man-appleipv6": { t: "Apple: IPv6-only networks", u: "https://developer.apple.com/support/ipv6/" },
    "man-azureinterviewer": {
      t: "Forum: how Azure network support interviews work (2022)",
      u: "https://www.teamblind.com/post/Prepararion-for-Support-Engineer-Support-Escalation-Engineer-role---Azure-Networking-Support-Engineer-in-MICROSOFT-fjE0N5dF"
    },
    "man-cf413": { t: "Cloudflare: error 413", u: "https://developers.cloudflare.com/support/troubleshooting/http-status-codes/4xx-client-error/error-413/" },
    "man-cfredirect": { t: "Cloudflare: too many redirects", u: "https://developers.cloudflare.com/ssl/troubleshooting/too-many-redirects/" },
    "man-cors": { t: "MDN: CORS", u: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS" },
    "man-cse2024": { t: "Candidate report, AWS Cloud Support Engineer (2024, Chinese)", u: "https://www.goodjob.life/experiences/6956558e8814aca60b5d6dac" },
    "man-cse2025": { t: "Candidate report, AWS Cloud Support Engineer (2025, Chinese)", u: "https://interview.tw/c/QOLX" },
    "b-curlconnect": { t: "curl source: lib/connect.c, the words that curl prints", u: "https://github.com/curl/curl/blob/master/lib/connect.c" },
    "b-ncat": { t: "nmap source: ncat, the nc of Amazon Linux", u: "https://github.com/nmap/nmap/blob/master/ncat/ncat_connect.c" },
    "lam-monitoring-metrics-types": { t: "Lambda: types of metrics, such as Throttles", u: "https://docs.aws.amazon.com/lambda/latest/dg/monitoring-metrics-types.html" },
    "ra-what-is-reachability-analyzer": { t: "Reachability Analyzer: what it is, and what it costs", u: "https://docs.aws.amazon.com/vpc/latest/reachability/what-is-reachability-analyzer.html" },
    "man-curl": { t: "curl manual", u: "https://curl.se/docs/manpage.html" },
    "man-curlerr": { t: "curl error codes", u: "https://curl.se/libcurl/c/libcurl-errors.html" },
    "man-dig": { t: "dig and nslookup manual", u: "https://bind9.readthedocs.io/en/latest/manpages.html" },
    "man-dockerports": { t: "Docker: published ports", u: "https://docs.docker.com/engine/network/port-publishing/" },
    "man-gafaq": { t: "Global Accelerator FAQ", u: "https://aws.amazon.com/global-accelerator/faqs/" },
    "man-getent": { t: "getent manual", u: "https://man7.org/linux/man-pages/man1/getent.1.html" },
    "man-hosts": { t: "hosts file manual", u: "https://man7.org/linux/man-pages/man5/hosts.5.html" },
    "man-ipaddr": { t: "ip address manual", u: "https://man7.org/linux/man-pages/man8/ip-address.8.html" },
    "man-ipconfig": { t: "Microsoft: ipconfig", u: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig" },
    "man-iperf": { t: "iperf3 manual", u: "https://software.es.net/iperf/invoking.html" },
    "man-ipneigh": { t: "ip neighbour manual", u: "https://man7.org/linux/man-pages/man8/ip-neighbour.8.html" },
    "man-iproute": { t: "ip route manual", u: "https://man7.org/linux/man-pages/man8/ip-route.8.html" },
    "man-ipsysctl": { t: "Linux kernel documentation: network settings", u: "https://docs.kernel.org/networking/ip-sysctl.html" },
    "man-iptables": { t: "iptables manual", u: "https://man7.org/linux/man-pages/man8/iptables.8.html" },
    "man-iptablesext": { t: "iptables: reject and drop", u: "https://man7.org/linux/man-pages/man8/iptables-extensions.8.html" },
    "man-kbridge": { t: "Linux kernel: how a bridge (switch) works", u: "https://docs.kernel.org/networking/bridge.html" },
    "jun-vlan": { t: "Juniper: VLANs, access ports and trunk ports", u: "https://www.juniper.net/documentation/us/en/software/junos/multicast-l2/topics/topic-map/bridging-and-vlans.html" },
    "jun-stp": { t: "Juniper: spanning tree, against loops between switches", u: "https://www.juniper.net/documentation/us/en/software/junos/stp-l2/topics/topic-map/spanning-tree-overview.html" },
    "jun-lag": { t: "Juniper: several cables as one link (link aggregation)", u: "https://www.juniper.net/documentation/us/en/software/junos/interfaces-ethernet-switches/topics/topic-map/switches-interface-aggregated.html" },
    "man-kdebugsvc": { t: "Kubernetes: debug Services", u: "https://kubernetes.io/docs/tasks/debug/debug-application/debug-service/" },
    "man-ksvc": { t: "Kubernetes: Services", u: "https://kubernetes.io/docs/concepts/services-networking/service/" },
    "man-loop": { t: "Amazon: the interview loop", u: "https://atoz.amazon/en-us/jobs/hiring-process/interview-loop" },
    "man-lpguide": { t: "Amazon interview guide", u: "https://www.aboutamazon.com/news/workplace/amazon-interview-guide" },
    "man-mtr": { t: "mtr project page", u: "https://github.com/traviscross/mtr" },
    "man-nc": { t: "nc manual", u: "https://man.openbsd.org/nc.1" },
    "man-nginx": { t: "nginx manual", u: "https://nginx.org/en/docs/http/ngx_http_core_module.html" },
    "man-nginxws": { t: "nginx: WebSocket", u: "https://nginx.org/en/docs/http/websocket.html" },
    "man-openssl": { t: "openssl s_client manual", u: "https://docs.openssl.org/master/man1/openssl-s_client/" },
    "man-opensslerr": { t: "OpenSSL certificate errors", u: "https://docs.openssl.org/master/man3/X509_STORE_CTX_get_error/" },
    "man-opensslx509": { t: "openssl x509 manual", u: "https://docs.openssl.org/master/man1/openssl-x509/" },
    "man-pcapfilter": { t: "tcpdump filter manual", u: "https://www.tcpdump.org/manpages/pcap-filter.7.html" },
    "man-ping": { t: "ping manual", u: "https://man7.org/linux/man-pages/man8/ping.8.html" },
    "man-resolvconf": { t: "resolv.conf manual", u: "https://man7.org/linux/man-pages/man5/resolv.conf.5.html" },
    "man-resolvectl": { t: "resolvectl manual", u: "https://man7.org/linux/man-pages/man1/resolvectl.1.html" },
    "x_nslookup": { t: "Microsoft: nslookup", u: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/nslookup" },
    "man-resolvedns": { t: "Microsoft: Resolve-DnsName", u: "https://learn.microsoft.com/en-us/powershell/module/dnsclient/resolve-dnsname" },
    "man-resolvedsvc": { t: "systemd-resolved manual", u: "https://man7.org/linux/man-pages/man8/systemd-resolved.service.8.html" },
    "man-soaprest": { t: "AWS: SOAP and REST compared", u: "https://aws.amazon.com/compare/the-difference-between-soap-rest/" },
    "man-ss": { t: "ss manual", u: "https://man7.org/linux/man-pages/man8/ss.8.html" },
    "man-tcpdump": { t: "tcpdump manual", u: "https://www.tcpdump.org/manpages/tcpdump.1.html" },
    "man-traceroute": { t: "traceroute manual", u: "https://man7.org/linux/man-pages/man8/traceroute.8.html" },
    "man-tracert": { t: "Microsoft: tracert", u: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/tracert" },
    "man-listen": { t: "listen manual: the queue of waiting connections", u: "https://man7.org/linux/man-pages/man2/listen.2.html" },
    "man-connect": { t: "connect manual", u: "https://man7.org/linux/man-pages/man2/connect.2.html" },
    "man-sftp": { t: "sftp manual", u: "https://man7.org/linux/man-pages/man1/sftp.1.html" },
    "man-getaddrinfo": { t: "getaddrinfo manual", u: "https://man7.org/linux/man-pages/man3/getaddrinfo.3.html" },
    "k-napi": { t: "Linux kernel: NAPI, how the network card reports new packets", u: "https://docs.kernel.org/networking/napi.html" },
    "rfc-4861": { t: "RFC 4861: Neighbor Discovery for IPv6", u: "https://www.rfc-editor.org/rfc/rfc4861.html" },
    "rfc-3550": { t: "RFC 3550: RTP, for audio and video in real time", u: "https://www.rfc-editor.org/rfc/rfc3550.html" },
    "rfc-8216": { t: "RFC 8216: HTTP Live Streaming", u: "https://www.rfc-editor.org/rfc/rfc8216.html" },
    "man-nginxup": { t: "nginx: upstream servers and load balancing methods", u: "https://nginx.org/en/docs/http/ngx_http_upstream_module.html" },
    "man-cf5xx": { t: "Cloudflare: 5xx errors", u: "https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-5xx-errors/" },
    "man-cf521": { t: "Cloudflare: error 521", u: "https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-5xx-errors/error-521/" },
    "man-cf522": { t: "Cloudflare: error 522", u: "https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-5xx-errors/error-522/" },
    "man-cf524": { t: "Cloudflare: error 524", u: "https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-5xx-errors/error-524/" },
    "man-cf525": { t: "Cloudflare: error 525", u: "https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-5xx-errors/error-525/" },
    "man-cforigin": { t: "Cloudflare: protect your origin server", u: "https://developers.cloudflare.com/fundamentals/security/protect-your-origin-server/" },
    "man-cfddos": { t: "Cloudflare: DDoS protection", u: "https://developers.cloudflare.com/ddos-protection/about/" },
    "man-wifiwin": { t: "Microsoft: fix Wi-Fi connection issues in Windows", u: "https://support.microsoft.com/en-us/windows/experience/connectivity-networking/fix-wi-fi-connection-issues-in-windows" },
    "man-osiwin": { t: "Microsoft: Windows network architecture and the OSI model", u: "https://learn.microsoft.com/en-us/windows-hardware/drivers/network/windows-network-architecture-and-the-osi-model" },
    "rfc-6265": { t: "RFC 6265: cookies", u: "https://www.rfc-editor.org/rfc/rfc6265.html" },
    "k-stats": { t: "Linux kernel: interface statistics", u: "https://docs.kernel.org/networking/statistics.html" },
    "k-portrange41": { t: "Linux 4.1 kernel documentation: the older local port range, 32768 to 61000", u: "https://github.com/torvalds/linux/blob/v4.1/Documentation/networking/ip-sysctl.txt" },
    "codedeploy-agent-config": { t: "CodeDeploy: agent configuration reference", u: "https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-agent-configuration.html" },
    "man-usposting": { t: "AWS job posting: Support Engineer II (Seattle, Herndon, Dallas)", u: "https://atoz.amazon/en-us/jobs/job/10619181" },
    "man-webfarm": { t: "Microsoft: one app on several servers", u: "https://learn.microsoft.com/en-us/aspnet/core/host-and-deploy/web-farm" },
    "man-xtablesnft": { t: "iptables on top of nftables, manual", u: "https://man7.org/linux/man-pages/man8/xtables-nft.8.html" },
    "network-manager-infrastructure-performance-what-is-nmip": {
      t: "Network Manager: What is Infrastructure Performance for AWS Network Manager?",
      u: "https://docs.aws.amazon.com/network-manager/latest/infrastructure-performance/what-is-nmip.html"
    },
    "nlb-edit-target-group-attributes": {
      t: "NLB: Edit target group attributes for your Network Load Balancer",
      u: "https://docs.aws.amazon.com/elasticloadbalancing/latest/network/edit-target-group-attributes.html"
    },
    "nlb-introduction": { t: "NLB: What is a Network Load Balancer?", u: "https://docs.aws.amazon.com/elasticloadbalancing/latest/network/introduction.html" },
    "nlb-load-balancer-security-groups": {
      t: "NLB: Update the security groups for your Network Load Balancer",
      u: "https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-security-groups.html"
    },
    "nlb-load-balancer-troubleshooting": {
      t: "NLB: Troubleshoot your Network Load Balancer",
      u: "https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-troubleshooting.html"
    },
    "nlb-network-load-balancers": { t: "NLB: Network Load Balancers", u: "https://docs.aws.amazon.com/elasticloadbalancing/latest/network/network-load-balancers.html" },
    "nlb-update-idle-timeout": {
      t: "NLB: Update the TCP idle timeout for your Network Load Balancer listener",
      u: "https://docs.aws.amazon.com/elasticloadbalancing/latest/network/update-idle-timeout.html"
    },
    "peer-troubleshoot-vpc-peering-connections": {
      t: "VPC peering: Troubleshoot a VPC peering connection",
      u: "https://docs.aws.amazon.com/vpc/latest/peering/troubleshoot-vpc-peering-connections.html"
    },
    "peer-vpc-peering-basics": { t: "VPC peering: How VPC peering connections work", u: "https://docs.aws.amazon.com/vpc/latest/peering/vpc-peering-basics.html" },
    "peer-what-is-vpc-peering": { t: "VPC peering: What is VPC peering?", u: "https://docs.aws.amazon.com/vpc/latest/peering/what-is-vpc-peering.html" },
    "peer-vpc-peering-routing": {
      t: "VPC peering: Update your route tables for a VPC peering connection",
      u: "https://docs.aws.amazon.com/vpc/latest/peering/vpc-peering-routing.html"
    },
    "peer-vpc-peering-security-groups": {
      t: "VPC peering: Update your security groups to reference peer security groups",
      u: "https://docs.aws.amazon.com/vpc/latest/peering/vpc-peering-security-groups.html"
    },
    "pl-create-interface-endpoint": {
      t: "PrivateLink: Access an AWS service using an interface VPC endpoint",
      u: "https://docs.aws.amazon.com/vpc/latest/privatelink/create-interface-endpoint.html"
    },
    "pl-gateway-endpoints": { t: "PrivateLink: Gateway endpoints", u: "https://docs.aws.amazon.com/vpc/latest/privatelink/gateway-endpoints.html" },
    "pl-privatelink-access-aws-services": {
      t: "PrivateLink: Access AWS services through AWS PrivateLink",
      u: "https://docs.aws.amazon.com/vpc/latest/privatelink/privatelink-access-aws-services.html"
    },
    "pl-vpc-endpoints-access": {
      t: "PrivateLink: Control access to VPC endpoints using endpoint policies",
      u: "https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints-access.html"
    },
    "pl-vpc-endpoints-s3": { t: "PrivateLink: Gateway endpoints for Amazon S3", u: "https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints-s3.html" },
    "r53-best-practices-dns": { t: "Route 53: Best practices for Amazon Route 53 DNS", u: "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html" },
    "r53-dns-configuring-dnssec-troubleshoot": {
      t: "Route 53: Troubleshooting DNSSEC signing",
      u: "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-configuring-dnssec-troubleshoot.html"
    },
    "r53-dns-failover-determining-health-of-endpoints": {
      t: "Route 53: How Amazon Route 53 determines whether a health check is healthy",
      u: "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-determining-health-of-endpoints.html"
    },
    "r53-dns-failover-problems": {
      t: "Route 53: How Amazon Route 53 averts failover problems",
      u: "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-problems.html"
    },
    "r53-dns-failover-router-firewall-rules": {
      t: "Route 53: Configuring router and firewall rules for Amazon Route 53 health checks",
      u: "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-router-firewall-rules.html"
    },
    "r53-dns-failover-simple-configs": {
      t: "Route 53: How health checks work in simple Amazon Route 53 configurations",
      u: "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-simple-configs.html"
    },
    "r53-health-checks-creating-values": {
      t: "Route 53: Values that you specify when you create or update health checks",
      u: "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/health-checks-creating-values.html"
    },
    "r53-health-checks-private-endpoints": {
      t: "Route 53: Private endpoint health checks",
      u: "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/health-checks-private-endpoints.html"
    },
    "r53-hosted-zone-private-considerations": {
      t: "Route 53: Considerations when working with a private hosted zone",
      u: "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/hosted-zone-private-considerations.html"
    },
    "r53-hosted-zone-private-public-dns-fallback": {
      t: "Route 53: Public DNS fallback for private hosted zones",
      u: "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/hosted-zone-private-public-dns-fallback.html"
    },
    "r53-hosted-zone-tiers": { t: "Route 53: Hosted zone tiers", u: "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/hosted-zone-tiers.html" },
    "r53-hosted-zones-private": { t: "Route 53: Working with private hosted zones", u: "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/hosted-zones-private.html" },
    "r53-migrate-dns-domain-in-use": {
      t: "Route 53: Making Route 53 the DNS service for a domain that's in use",
      u: "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/migrate-dns-domain-in-use.html"
    },
    "r53-resolver": { t: "Route 53: What is Route 53 VPC Resolver?", u: "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html" },
    "r53-resolver-overview-dsn-queries-to-vpc": {
      t: "Route 53: Resolving DNS queries between VPCs and your network",
      u: "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver-overview-DSN-queries-to-vpc.html"
    },
    "r53-resolver-overview-forward-vpc-to-network": {
      t: "Route 53: How Resolver endpoints forward DNS queries from your VPCs to your network",
      u: "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver-overview-forward-vpc-to-network.html"
    },
    "r53-resource-record-sets-choosing-alias-non-alias": {
      t: "Route 53: Choosing between alias and non-alias records",
      u: "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html"
    },
    "r53-resourcerecordtypes": { t: "Route 53: Supported DNS record types", u: "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html" },
    "r53-routing-policy": { t: "Route 53: Choosing a routing policy", u: "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html" },
    "r53-routing-policy-geo": { t: "Route 53: Geolocation routing", u: "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy-geo.html" },
    "r53-routing-policy-multivalue": { t: "Route 53: Multivalue answer routing", u: "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy-multivalue.html" },
    "r53-routing-policy-simple": { t: "Route 53: Simple routing", u: "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy-simple.html" },
    "r53-routing-policy-weighted": { t: "Route 53: Weighted routing", u: "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy-weighted.html" },
    "r53-routing-to-ec2-instance": { t: "Route 53: Routing traffic to an Amazon EC2 instance", u: "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-to-ec2-instance.html" },
    "r53-troubleshooting-domain-unavailable": {
      t: "Route 53: My domain is unavailable on the internet",
      u: "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-domain-unavailable.html"
    },
    "r53-troubleshooting-new-dns-settings-not-in-effect": {
      t: "Route 53: I changed DNS settings, but they haven't taken effect",
      u: "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html"
    },
    "r53-welcome-dns-service": {
      t: "Route 53: How internet traffic is routed to your website or web application",
      u: "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/welcome-dns-service.html"
    },
    "ra-explanation-codes": {
      t: "Reachability Analyzer: Reachability Analyzer explanation codes",
      u: "https://docs.aws.amazon.com/vpc/latest/reachability/explanation-codes.html"
    },
    "ra-getting-started-cli": {
      t: "Reachability Analyzer: Getting started with Reachability Analyzer using the AWS CLI",
      u: "https://docs.aws.amazon.com/vpc/latest/reachability/getting-started-cli.html"
    },
    "ra-how-reachability-analyzer-works": {
      t: "Reachability Analyzer: How Reachability Analyzer works",
      u: "https://docs.aws.amazon.com/vpc/latest/reachability/how-reachability-analyzer-works.html"
    },
    "rds-chap-mysql": { t: "RDS: Amazon RDS for MySQL", u: "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_MySQL.html" },
    "rds-chap-troubleshooting": { t: "RDS: Troubleshooting for Amazon RDS", u: "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_Troubleshooting.html" },
    "rfc-1034": { t: "RFC 1034: how DNS works", u: "https://www.rfc-editor.org/rfc/rfc1034.html" },
    "rfc-1035": { t: "RFC 1035: DNS messages", u: "https://www.rfc-editor.org/rfc/rfc1035.html" },
    "rfc-1122": { t: "RFC 1122: Internet hosts", u: "https://www.rfc-editor.org/rfc/rfc1122.html" },
    "rfc-1191": { t: "RFC 1191: path MTU discovery", u: "https://www.rfc-editor.org/rfc/rfc1191.html" },
    "rfc-1812": { t: "RFC 1812: routers", u: "https://www.rfc-editor.org/rfc/rfc1812.html" },
    "rfc-1918": { t: "RFC 1918: private addresses", u: "https://www.rfc-editor.org/rfc/rfc1918.html" },
    "rfc-2131": { t: "RFC 2131: DHCP", u: "https://www.rfc-editor.org/rfc/rfc2131.html" },
    "rfc-2308": { t: "RFC 2308: negative DNS answers", u: "https://www.rfc-editor.org/rfc/rfc2308.html" },
    "rfc-3022": { t: "RFC 3022: NAT and PAT", u: "https://www.rfc-editor.org/rfc/rfc3022.html" },
    "rfc-3819": { t: "RFC 3819: how a link affects TCP", u: "https://www.rfc-editor.org/rfc/rfc3819.html" },
    "rfc-3927": { t: "RFC 3927: link-local addresses", u: "https://www.rfc-editor.org/rfc/rfc3927.html" },
    "rfc-4271": { t: "RFC 4271: BGP", u: "https://www.rfc-editor.org/rfc/rfc4271.html" },
    "rfc-4456": { t: "RFC 4456: BGP route reflectors", u: "https://www.rfc-editor.org/rfc/rfc4456.html" },
    "rfc-4632": { t: "RFC 4632: CIDR", u: "https://www.rfc-editor.org/rfc/rfc4632.html" },
    "rfc-5321": { t: "RFC 5321: SMTP", u: "https://www.rfc-editor.org/rfc/rfc5321.html" },
    "rfc-5789": { t: "RFC 5789: the PATCH method", u: "https://www.rfc-editor.org/rfc/rfc5789.html" },
    "rfc-6066": { t: "RFC 6066: TLS extensions with SNI", u: "https://www.rfc-editor.org/rfc/rfc6066.html" },
    "rfc-6409": { t: "RFC 6409: handing in mail, port 587", u: "https://www.rfc-editor.org/rfc/rfc6409.html" },
    "rfc-6585": { t: "RFC 6585: more HTTP status codes", u: "https://www.rfc-editor.org/rfc/rfc6585.html" },
    "rfc-6877": { t: "RFC 6877: IPv4 services in IPv6 mobile networks", u: "https://www.rfc-editor.org/rfc/rfc6877.html" },
    "rfc-7296": { t: "RFC 7296: IKE", u: "https://www.rfc-editor.org/rfc/rfc7296.html" },
    "rfc-7323": { t: "RFC 7323: TCP on fast and long paths", u: "https://www.rfc-editor.org/rfc/rfc7323.html" },
    "rfc-768": { t: "RFC 768: UDP", u: "https://www.rfc-editor.org/rfc/rfc768.html" },
    "rfc-791": { t: "RFC 791: Internet Protocol", u: "https://www.rfc-editor.org/rfc/rfc791.html" },
    "rfc-792": { t: "RFC 792: ICMP", u: "https://www.rfc-editor.org/rfc/rfc792.html" },
    "rfc-826": { t: "RFC 826: ARP", u: "https://www.rfc-editor.org/rfc/rfc826.html" },
    "rfc-8314": { t: "RFC 8314: TLS for mail programs, port 465", u: "https://www.rfc-editor.org/rfc/rfc8314.html" },
    "rfc-8446": { t: "RFC 9846: TLS 1.3 (July 2026; it replaced RFC 8446)", u: "https://www.rfc-editor.org/rfc/rfc9846.html" },
    "rfc-9110": { t: "RFC 9110: HTTP", u: "https://www.rfc-editor.org/rfc/rfc9110.html" },
    "rfc-9112": { t: "RFC 9112: HTTP/1.1 messages", u: "https://www.rfc-editor.org/rfc/rfc9112.html" },
    "rfc-9113": { t: "RFC 9113: HTTP/2", u: "https://www.rfc-editor.org/rfc/rfc9113.html" },
    "rfc-9114": { t: "RFC 9114: HTTP/3", u: "https://www.rfc-editor.org/rfc/rfc9114.html" },
    "rfc-9293": { t: "RFC 9293: TCP", u: "https://www.rfc-editor.org/rfc/rfc9293.html" },
    "rfc-959": { t: "RFC 959: FTP", u: "https://www.rfc-editor.org/rfc/rfc959.html" },
    "route53-apireference-api-changeresourcerecordsets": { t: "Route 53 API: ChangeResourceRecordSets", u: "https://docs.aws.amazon.com/Route53/latest/APIReference/API_ChangeResourceRecordSets.html" },
    "s3-cors-troubleshooting": { t: "S3: Troubleshooting CORS", u: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/cors-troubleshooting.html" },
    "s3-get-request-ids": { t: "S3: Getting Amazon S3 request IDs for AWS Support", u: "https://docs.aws.amazon.com/AmazonS3/latest/developerguide/get-request-ids.html" },
    "s3-presignedurluploadobject": { t: "S3: Uploading objects with presigned URLs", u: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/PresignedUrlUploadObject.html" },
    "s3-privatelink-interface-endpoints": { t: "S3: AWS PrivateLink for Amazon S3", u: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/privatelink-interface-endpoints.html" },
    "s3-troubleshoot-403-errors": {
      t: "S3: Troubleshoot access denied (403 Forbidden) errors in Amazon S3",
      u: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/troubleshoot-403-errors.html"
    },
    "sdk-for-java-developer-guide-jvm-ttl-dns": { t: "AWS: Set the JVM TTL for DNS name lookups", u: "https://docs.aws.amazon.com/sdk-for-java/latest/developer-guide/jvm-ttl-dns.html" },
    "sdkref-guide-feature-imds-credentials": { t: "AWS SDKs: IMDS credential provider", u: "https://docs.aws.amazon.com/sdkref/latest/guide/feature-imds-credentials.html" },
    "sdkref-guide-feature-retry-behavior": { t: "AWS SDKs: Retry behavior", u: "https://docs.aws.amazon.com/sdkref/latest/guide/feature-retry-behavior.html" },
    "sts-apireference-api-getcalleridentity": { t: "AWS sign-in API: GetCallerIdentity", u: "https://docs.aws.amazon.com/STS/latest/APIReference/API_GetCallerIdentity.html" },
    "sts-apireference-commonerrors": { t: "AWS sign-in API: Common Error Types", u: "https://docs.aws.amazon.com/STS/latest/APIReference/CommonErrors.html" },
    "systems-manager-userguide-session-manager": {
      t: "Systems Manager: AWS Systems Manager Session Manager",
      u: "https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager.html"
    },
    "systems-manager-userguide-session-manager-prerequisites": {
      t: "Systems Manager: Step 1: Complete Session Manager prerequisites",
      u: "https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager-prerequisites.html"
    },
    "tf-cli-commands-apply": { t: "Terraform: terraform apply command reference", u: "https://developer.hashicorp.com/terraform/cli/commands/apply" },
    "tf-cli-state-taint": { t: "Terraform: Recreate resources", u: "https://developer.hashicorp.com/terraform/cli/state/taint" },
    "tgw-how-transit-gateways-work": { t: "Transit Gateway: How AWS Transit Gateway works", u: "https://docs.aws.amazon.com/vpc/latest/tgw/how-transit-gateways-work.html" },
    "tgw-tgw-nat": { t: "Transit Gateway: 1:1 NAT in AWS Transit Gateway", u: "https://docs.aws.amazon.com/vpc/latest/tgw/tgw-nat.html" },
    "tgw-tgw-vpc-attachments": { t: "Transit Gateway: Amazon VPC attachments in AWS Transit Gateway", u: "https://docs.aws.amazon.com/vpc/latest/tgw/tgw-vpc-attachments.html" },
    "tgw-transit-gateway-quotas": { t: "Transit Gateway: AWS Transit Gateway Quotas", u: "https://docs.aws.amazon.com/vpc/latest/tgw/transit-gateway-quotas.html" },
    "vpc-amazon-vpc-limits": { t: "VPC: Amazon VPC quotas", u: "https://docs.aws.amazon.com/vpc/latest/userguide/amazon-vpc-limits.html" },
    "vpc-amazondns-concepts": { t: "VPC: Understanding Amazon DNS", u: "https://docs.aws.amazon.com/vpc/latest/userguide/AmazonDNS-concepts.html" },
    "vpc-configure-subnets": { t: "VPC: Subnets for your VPC", u: "https://docs.aws.amazon.com/vpc/latest/userguide/configure-subnets.html" },
    "vpc-custom-network-acl": { t: "VPC: Custom network ACLs for your VPC", u: "https://docs.aws.amazon.com/vpc/latest/userguide/custom-network-acl.html" },
    "vpc-default-vpc": { t: "VPC: Default VPCs", u: "https://docs.aws.amazon.com/vpc/latest/userguide/default-vpc.html" },
    "vpc-default-subnet": { t: "VPC: Default subnets", u: "https://docs.aws.amazon.com/vpc/latest/userguide/default-subnet.html" },
    "vpc-dhcpoptionset": { t: "VPC: Work with DHCP option sets", u: "https://docs.aws.amazon.com/vpc/latest/userguide/DHCPOptionSet.html" },
    "vpc-dhcpoptionsetconcepts": { t: "VPC: DHCP option set concepts", u: "https://docs.aws.amazon.com/vpc/latest/userguide/DHCPOptionSetConcepts.html" },
    "vpc-egress-only-internet-gateway": {
      t: "VPC: Enable outbound IPv6 traffic using an egress-only internet gateway",
      u: "https://docs.aws.amazon.com/vpc/latest/userguide/egress-only-internet-gateway.html"
    },
    "vpc-flow-log-records": { t: "VPC: Flow log records", u: "https://docs.aws.amazon.com/vpc/latest/userguide/flow-log-records.html" },
    "vpc-flow-logs-basics": { t: "VPC: Flow logs basics", u: "https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-basics.html" },
    "vpc-flow-logs-limitations": { t: "VPC: Flow log limitations", u: "https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-limitations.html" },
    "vpc-flow-logs-records-examples": { t: "VPC: Flow log record examples", u: "https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-records-examples.html" },
    "vpc-infrastructure-security": { t: "VPC: Infrastructure security in Amazon VPC", u: "https://docs.aws.amazon.com/vpc/latest/userguide/infrastructure-security.html" },
    "vpc-metrics-dimensions-nat-gateway": { t: "VPC: NAT gateway metrics and dimensions", u: "https://docs.aws.amazon.com/vpc/latest/userguide/metrics-dimensions-nat-gateway.html" },
    "vpc-nacl-rules": { t: "VPC: Network ACL rules", u: "https://docs.aws.amazon.com/vpc/latest/userguide/nacl-rules.html" },
    "vpc-nat-gateway-basics": { t: "VPC: NAT gateway basics", u: "https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-basics.html" },
    "vpc-nat-gateway-nat64-dns64": { t: "VPC: DNS64 and NAT64", u: "https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-nat64-dns64.html" },
    "vpc-nat-gateway-troubleshooting": { t: "VPC: Troubleshoot NAT gateways", u: "https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-troubleshooting.html" },
    "vpc-nat-gateways-regional": {
      t: "VPC: Regional NAT gateways for automatic multi-AZ expansion",
      u: "https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateways-regional.html"
    },
    "vpc-network-access-analyzer-how-network-access-analyzer-works": {
      t: "Network Access Analyzer: How Network Access Analyzer works",
      u: "https://docs.aws.amazon.com/vpc/latest/network-access-analyzer/how-network-access-analyzer-works.html"
    },
    "vpc-network-access-analyzer-what-is-network-access-analyzer": {
      t: "Network Access Analyzer: What is Network Access Analyzer?",
      u: "https://docs.aws.amazon.com/vpc/latest/network-access-analyzer/what-is-network-access-analyzer.html"
    },
    "vpc-path-mtu-discovery": { t: "VPC: Path MTU Discovery and network ACLs", u: "https://docs.aws.amazon.com/vpc/latest/userguide/path_mtu_discovery.html" },
    "vpc-route-tables-priority": { t: "VPC: How route priority works", u: "https://docs.aws.amazon.com/vpc/latest/userguide/route-tables-priority.html" },
    "vpc-security-group-rules": { t: "VPC: Security group rules", u: "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html" },
    "vpc-security-vpc-bpa": { t: "VPC: Block public access to VPCs and subnets", u: "https://docs.aws.amazon.com/vpc/latest/userguide/security-vpc-bpa.html" },
    "vpc-subnet-route-tables": { t: "VPC: Subnet route tables", u: "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html" },
    "vpc-subnet-sizing": { t: "VPC: Subnet CIDR blocks", u: "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html" },
    "vpc-view-vpc-resource-map": { t: "VPC: Visualize the resources in your VPC", u: "https://docs.aws.amazon.com/vpc/latest/userguide/view-vpc-resource-map.html" },
    "vpc-vpc-dns-updating": { t: "VPC: View and update DNS attributes for your VPC", u: "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-dns-updating.html" },
    "vpc-vpc-internet-gateway": {
      t: "VPC: Enable internet access for a VPC using an internet gateway",
      u: "https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Internet_Gateway.html"
    },
    "vpc-vpc-migrate-ipv6": { t: "VPC: IPv6 support for your VPC", u: "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-migrate-ipv6.html" },
    "vpc-vpc-migrate-ipv6-add": { t: "VPC: Add IPv6 support for your VPC", u: "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-migrate-ipv6-add.html" },
    "vpc-vpc-nat": { t: "VPC: Connect to the internet or other networks using NAT devices", u: "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat.html" },
    "vpc-vpc-nat-comparison": { t: "VPC: Compare NAT gateways and NAT instances", u: "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-comparison.html" },
    "vpc-vpc-nat-gateway": { t: "VPC: NAT gateways", u: "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html" },
    "vpc-vpc-network-acls": {
      t: "VPC: Control subnet traffic with network access control lists",
      u: "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html"
    },
    "vpc-what-is-amazon-vpc": { t: "VPC: What is Amazon VPC?", u: "https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html" },
    "vpc-workwithroutetables": { t: "VPC: Manage subnet route tables", u: "https://docs.aws.amazon.com/vpc/latest/userguide/WorkWithRouteTables.html" },
    "vpn-cg-requirements": { t: "Site-to-Site VPN: Requirements for a customer gateway device (one pair for each tunnel, and policy-based devices)", u: "https://docs.aws.amazon.com/vpn/latest/s2svpn/CGRequirements.html" },
    "vpn-cgw-best-practice": {
      t: "Site-to-Site VPN: Best practices for an AWS Site-to-Site VPN customer gateway device",
      u: "https://docs.aws.amazon.com/vpn/latest/s2svpn/cgw-best-practice.html"
    },
    "vpn-endpoint-replacements": {
      t: "Site-to-Site VPN: AWS Site-to-Site VPN tunnel endpoint replacements",
      u: "https://docs.aws.amazon.com/vpn/latest/s2svpn/endpoint-replacements.html"
    },
    "vpn-firewallrules": {
      t: "Site-to-Site VPN: Firewall rules for an AWS Site-to-Site VPN customer gateway device",
      u: "https://docs.aws.amazon.com/vpn/latest/s2svpn/FirewallRules.html"
    },
    "vpn-generic-troubleshooting": {
      t: "Site-to-Site VPN: Troubleshoot AWS Site-to-Site VPN connectivity when using Border Gateway Protocol",
      u: "https://docs.aws.amazon.com/vpn/latest/s2svpn/Generic_Troubleshooting.html"
    },
    "vpn-generic-troubleshooting-nobgp": {
      t: "Site-to-Site VPN: Troubleshoot AWS Site-to-Site VPN connectivity without Border Gateway Protocol",
      u: "https://docs.aws.amazon.com/vpn/latest/s2svpn/Generic_Troubleshooting_noBGP.html"
    },
    "vpn-how-it-works": { t: "Site-to-Site VPN: How AWS Site-to-Site VPN works", u: "https://docs.aws.amazon.com/vpn/latest/s2svpn/how_it_works.html" },
    "vpn-initiate-vpn-tunnels": {
      t: "Site-to-Site VPN: AWS Site-to-Site VPN tunnel initiation options",
      u: "https://docs.aws.amazon.com/vpn/latest/s2svpn/initiate-vpn-tunnels.html"
    },
    "vpn-monitoring-cloudwatch-vpn": {
      t: "Site-to-Site VPN: Monitor AWS Site-to-Site VPN tunnels using Amazon CloudWatch",
      u: "https://docs.aws.amazon.com/vpn/latest/s2svpn/monitoring-cloudwatch-vpn.html"
    },
    "vpn-monitoring-logs": { t: "Site-to-Site VPN: AWS Site-to-Site VPN logs", u: "https://docs.aws.amazon.com/vpn/latest/s2svpn/monitoring-logs.html" },
    "vpn-tunnel-configure": {
      t: "Site-to-Site VPN: Configure tunnel options for AWS Site-to-Site VPN",
      u: "https://docs.aws.amazon.com/vpn/latest/s2svpn/tunnel-configure.html"
    },
    "vpn-vpn-limits": { t: "Site-to-Site VPN: AWS Site-to-Site VPN quotas", u: "https://docs.aws.amazon.com/vpn/latest/s2svpn/vpn-limits.html" },
    "vpn-vpn-route-priority": {
      t: "Site-to-Site VPN: Route tables and AWS Site-to-Site VPN route priority",
      u: "https://docs.aws.amazon.com/vpn/latest/s2svpn/vpn-route-priority.html"
    },
    "vpn-vpnroutingtypes": { t: "Site-to-Site VPN: AWS Site-to-Site VPN routing options", u: "https://docs.aws.amazon.com/vpn/latest/s2svpn/VPNRoutingTypes.html" },
    "vpn-vpntunnels": {
      t: "Site-to-Site VPN: Tunnel options for your AWS Site-to-Site VPN connection",
      u: "https://docs.aws.amazon.com/vpn/latest/s2svpn/VPNTunnels.html"
    },
    "vpn-your-cgw": { t: "Site-to-Site VPN: AWS Site-to-Site VPN customer gateway devices", u: "https://docs.aws.amazon.com/vpn/latest/s2svpn/your-cgw.html" },
    "waf-developerguide-aws-managed-rule-groups-baseline": { t: "AWS WAF: Baseline rule groups", u: "https://docs.aws.amazon.com/waf/latest/developerguide/aws-managed-rule-groups-baseline.html" },
    "wellarchitected-framework-fnd07-bp01": {
      t: "AWS: FND07-BP01 Define your network and connectivity strategy and centralized resources",
      u: "https://docs.aws.amazon.com/wellarchitected/latest/framework/fnd07-bp01.html"
    },
    "wellarchitected-framework-rel02-bp01": {
      t: "AWS: REL02-BP01 Use highly available network connectivity for your workload public endpoints",
      u: "https://docs.aws.amazon.com/wellarchitected/latest/framework/rel02-bp01.html"
    },
    "wellarchitected-framework-rel02-bp02": {
      t: "AWS: REL02-BP02 Provision redundant connectivity between private networks in the cloud and on-premises environments",
      u: "https://docs.aws.amazon.com/wellarchitected/latest/framework/rel02-bp02.html"
    },
    "wellarchitected-framework-rel12-bp05": { t: "AWS: REL12-BP05 Conduct game days regularly", u: "https://docs.aws.amazon.com/wellarchitected/latest/framework/rel12-bp05.html" },
    "wp-building-scalable-secure-multi-vpc-network-infrastructure-aws-privatelink": {
      t: "AWS whitepaper: AWS PrivateLink",
      u: "https://docs.aws.amazon.com/whitepapers/latest/building-scalable-secure-multi-vpc-network-infrastructure/aws-privatelink.html"
    },
    "wp-building-scalable-secure-multi-vpc-network-infrastructure-private-nat-gateway": {
      t: "AWS whitepaper: Private NAT Gateway",
      u: "https://docs.aws.amazon.com/whitepapers/latest/building-scalable-secure-multi-vpc-network-infrastructure/private-nat-gateway.html"
    },
    "wp-building-scalable-secure-multi-vpc-network-infrastructure-transit-gateway": {
      t: "AWS whitepaper: AWS Transit Gateway",
      u: "https://docs.aws.amazon.com/whitepapers/latest/building-scalable-secure-multi-vpc-network-infrastructure/transit-gateway.html"
    },
    "wp-building-scalable-secure-multi-vpc-network-infrastructure-vpc-peering": {
      t: "AWS whitepaper: VPC peering",
      u: "https://docs.aws.amazon.com/whitepapers/latest/building-scalable-secure-multi-vpc-network-infrastructure/vpc-peering.html"
    },
    c_gtse: { t: "Google Cloud technical solutions engineer: two short replies (Blind, 2021)", u: "https://www.teamblind.com/post/cloud-tse-troubleshooting-questions-vjvmnqsj" },
    c_nx25: { t: "Nutanix support role, hired (2024, for 2025)", u: "https://www.geeksforgeeks.org/interview-experiences/nutanix-interview-experience-systems-reliability-engineer-2025/" },
    c_netapp: { t: "NetApp technical support engineer, hired (2020)", u: "https://www.geeksforgeeks.org/interview-experiences/netapp-interview-experience/" },
    c_tamloop: { t: "AWS technical account manager, hired: the loop (2025)", u: "https://newsletter.bigtechcareers.com/p/the-aws-loop-interview-experience" },
    c_dep21: { t: "AWS Cloud Support Engineer, Deployment: before a fourth interview at Amazon, with advice from someone who passed a virtual loop (Blind, 2021)", u: "https://www.teamblind.com/post/tips-for-clearing-amz-cloud-support-engineer-deployment-4efdxxdr" },
    c_ms2: { t: "Microsoft support engineer, web apps (2022)", u: "https://www.geeksforgeeks.org/interview-experiences/microsoft-interview-experience-for-support-engineer-2/" },
    c_tam22: { t: "AWS technical account manager: how deep the questions go, and what rating yourself does (Blind, 2022)", u: "https://www.teamblind.com/post/aws-sr-tam-loop-technical-questions-depth-s5t5yr41" },
    "iana-files": { t: "IANA root trust anchors", u: "https://www.iana.org/dnssec/files" },
    "root-servers-root-servers": { t: "root-servers.org", u: "https://root-servers.org/" },
    "rfc-editor-rfc5011": { t: "RFC 5011 (trust anchor updates)", u: "https://www.rfc-editor.org/rfc/rfc5011.html" },
    "rfc-editor-rfc9525": { t: "RFC 9525", u: "https://www.rfc-editor.org/rfc/rfc9525.html" },
    "developer-strict-transport-security": { t: "MDN: Strict Transport Security", u: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Strict-Transport-Security" },
    "requests-advanced": { t: "Requests: advanced", u: "https://requests.readthedocs.io/en/latest/user/advanced/" },
    "nginx-configuring-https-servers": { t: "nginx: HTTPS servers and certificate chains", u: "https://nginx.org/en/docs/http/configuring_https_servers.html" },
    "developers-error-526": { t: "error 526", u: "https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-5xx-errors/error-526/" },
    "developers-cache-responses": { t: "Cloudflare: cache responses", u: "https://developers.cloudflare.com/cache/concepts/cache-responses/" },
    "developers-default-cache-behavior": { t: "Cloudflare: default cache behavior", u: "https://developers.cloudflare.com/cache/concepts/default-cache-behavior/" },
    "developers-gathering-information-for-troubleshoo": { t: "Cloudflare: gathering information for troubleshooting sites", u: "https://developers.cloudflare.com/support/troubleshooting/general-troubleshooting/gathering-information-for-troubleshooting-sites/" },
    "nginx-ngx-http-proxy-module": { t: "nginx documentation: the proxy module (proxy_buffering, proxy_read_timeout)", u: "https://nginx.org/en/docs/http/ngx_http_proxy_module.html" },
    "aws-programming-errors": { t: "DynamoDB: error codes", u: "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Programming.Errors.html" },
    "aws-troubleshooting-and-common-mistakes": { t: "AppSync: common mistakes", u: "https://docs.aws.amazon.com/appsync/latest/devguide/troubleshooting-and-common-mistakes.html" },
    "aws-handle-errors-in-lambda-integration": { t: "API Gateway: Lambda errors", u: "https://docs.aws.amazon.com/apigateway/latest/developerguide/handle-errors-in-lambda-integration.html" },
    "fastapi-handling-errors": { t: "FastAPI: handling errors", u: "https://fastapi.tiangolo.com/tutorial/handling-errors/" },
    "aws-routetables": { t: "AWS, route table concepts", u: "https://docs.aws.amazon.com/vpc/latest/userguide/RouteTables.html" },
    "aws-api-route": { t: "AWS, the Route fields Origin and State", u: "https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_Route.html" },
    "aws-example-bucket-policies-vpc-endpoint": { t: "AWS, bucket policies for VPC endpoints", u: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/example-bucket-policies-vpc-endpoint.html" },
    "aws-pricing": { t: "Amazon VPC pricing", u: "https://aws.amazon.com/vpc/pricing/" },
    "repost-alb-troubleshoot-503-errors": { t: "AWS re:Post: Troubleshoot 503 errors from an Application Load Balancer", u: "https://repost.aws/knowledge-center/alb-troubleshoot-503-errors" },
    "aws-target-group-register-targets": { t: "NLB target security groups", u: "https://docs.aws.amazon.com/elasticloadbalancing/latest/network/target-group-register-targets.html" },
    "raw-ngx-http-request": { t: "nginx source: ngx http request.h", u: "https://raw.githubusercontent.com/nginx/nginx/master/src/http/ngx_http_request.h" },
    "aws-vpn-static-dynamic": { t: "AWS, static and dynamic routing", u: "https://docs.aws.amazon.com/vpn/latest/s2svpn/vpn-static-dynamic.html" },
    "aws-tgw-route-tables": { t: "AWS, transit gateway route tables", u: "https://docs.aws.amazon.com/vpc/latest/tgw/tgw-route-tables.html" },
    "aws-resolver-forwarding-inbound-queries-values": { t: "AWS, inbound endpoint settings", u: "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver-forwarding-inbound-queries-values.html" },
    "youtube-watch": { t: "Video, 5 min: What happens when you type a URL into your browser? (ByteByteGo)", u: "https://www.youtube.com/watch?v=AlkDbnbv7dk" },
    "youtube-watch-2": { t: "Video, 9 min: DNS 101 Miniseries #3 - How DNS actually works ... walking the tree (LearnCantrill)", u: "https://www.youtube.com/watch?v=xf01fJQsagQ" },
    "youtube-watch-3": { t: "Video, 44 min: TCP - 12 simple ideas to explain the Transmission Control Protocol (Practical Networking)", u: "https://www.youtube.com/watch?v=JFch3ctY6nE" },
    "youtube-watch-4": { t: "Video, 6 min: SSL, TLS, HTTPS Explained (ByteByteGo)", u: "https://www.youtube.com/watch?v=j9QmMEWmcfo" },
    "youtube-watch-5": { t: "Video, 5 min: HTTP Status Codes Explained In 5 Minutes (ByteByteGo)", u: "https://www.youtube.com/watch?v=qmpUfWN7hh4" },
    "youtube-watch-6": { t: "Video, 9 min: What is Subnetting? - Subnetting Mastery - Part 1 of 7 (Practical Networking)", u: "https://www.youtube.com/watch?v=BWZ-MHIhqjM" },
    "youtube-watch-7": { t: "Video, 5 min: What is OSI Model | Real World Examples (ByteByteGo)", u: "https://www.youtube.com/watch?v=0y6FtKsg6J4" },
    "youtube-watch-8": { t: "Video, 14 min: How to Use the dig Command in Linux | DNS Lookup Tutorial (Learn Linux TV)", u: "https://www.youtube.com/watch?v=_6aL4m8aDjc" },
    "youtube-watch-9": { t: "Video, 9 min: How do I fix Connection refused or Connection timed out errors when connecting to an EC2 instance? (Amazon Web Services)", u: "https://www.youtube.com/watch?v=b1K0CNYxtC0" },
    "aws-what-happens-when-you-type-a-url-into-your-b": { t: "What happens when you type a URL into your browser?", u: "https://aws.amazon.com/blogs/mobile/what-happens-when-you-type-a-url-into-your-browser/" },
    "learn-three-way-handshake-via-tcpip": { t: "The three-way handshake via TCP/IP", u: "https://learn.microsoft.com/en-us/troubleshoot/windows-server/networking/three-way-handshake-via-tcpip" },
    "cloudflare-what-happens-in-a-tls-handshake": { t: "What happens in a TLS handshake?", u: "https://www.cloudflare.com/learning/ssl/what-happens-in-a-tls-handshake/" },
    "developer-status": { t: "HTTP response status codes", u: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status" },
    "everything-verbose": { t: "curl: verbose output", u: "https://everything.curl.dev/usingcurl/verbose/" }
  }
};
