// Term cards, primary topic Azure cloud operations. A merged card keeps the other wording under also.
// Fields: id, term, full, topic, topics, roles, match (aliases), short, more, ex, vs, test, see, zh/py/zhTw/zhSrc (Mandarin), from.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "azure-resource-manager",
    "term": "Azure Resource Manager",
    "full": "",
    "topic": "ops",
    "match": [
      "Azure Resource Manager"
    ],
    "short": "The deployment and management service for Azure that every portal, CLI, SDK, and template request goes through.",
    "more": "Resource Manager authenticates and authorizes each request before forwarding it to the right Azure service. Because all tools use the same API, results are consistent. Azure RBAC, tags, locks, ARM templates, and Bicep files all work through it.",
    "ex": "`az deployment group create --resource-group rg-data --template-file main.bicep` sends the Bicep deployment to Resource Manager.",
    "vs": "Control plane versus data plane: Resource Manager handles creating, updating, and deleting resources, not reading a blob or a secret.",
    "test": "Say that RBAC and Azure Policy are enforced through Resource Manager, which is why one role assignment works the same in the portal and the CLI.",
    "see": [
      "azure-resource-group",
      "azure-rbac",
      "arm-what-if"
    ],
    "topics": [
      "ops"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:azure-resource-manager"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "azure-management-group",
    "term": "Management group",
    "full": "",
    "topic": "ops",
    "match": [
      "management group",
      "management groups"
    ],
    "short": "A container above subscriptions used to apply access and policy to many subscriptions at once.",
    "more": "Azure has four scope levels: management group, subscription, resource group, and resource. Lower levels inherit settings such as role assignments and policy assignments from higher levels. A role assigned at a management group applies to the subscriptions in it.",
    "ex": "An Allowed Locations policy assigned at the Production management group applies to every subscription under it.",
    "vs": "A subscription is a billing and access boundary that holds resource groups; a management group only groups subscriptions.",
    "test": "Explain inheritance: a policy or role assigned high up flows down, so a surprise deny may come from a parent management group.",
    "see": [
      "azure-resource-group",
      "azure-policy",
      "azure-rbac"
    ],
    "topics": [
      "ops"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:azure-management-group"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "azure-resource-group",
    "term": "Resource group",
    "full": "",
    "topic": "ops",
    "match": [
      "resource group",
      "resource groups"
    ],
    "short": "A container for related resources that share the same life cycle.",
    "more": "Each resource exists in only one resource group, and you can move it to another group. A few resource types live at subscription, management group or tenant scope instead. Resources can be in different regions than their group, and the group location is where its metadata is stored. Deleting a resource group deletes every resource in it. Tags on a resource group are not inherited by its resources.",
    "ex": "rg-ingest-prod holds the storage account, the Data Factory, and the Key Vault for one pipeline, so they deploy and delete together.",
    "vs": "Tags group resources logically across resource groups; a resource group is a hard container with one owner per resource.",
    "test": "Two traps: deleting the group deletes everything in it, and resources do not inherit the group's tags.",
    "see": [
      "azure-management-group",
      "azure-resource-manager",
      "azure-rbac"
    ],
    "topics": [
      "ops"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:azure-resource-group"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "azure-rbac",
    "term": "Azure RBAC",
    "full": "Azure role-based access control",
    "topic": "ops",
    "match": [
      "Azure RBAC",
      "role-based access control",
      "role assignment",
      "role assignments"
    ],
    "short": "The authorization system that controls who can do what on which Azure resources.",
    "more": "A role assignment joins a security principal (user, group, service principal, or managed identity), a role definition, and a scope. RBAC is additive: your effective permissions are the sum of your assignments. Owner can manage everything and assign roles; Contributor can manage everything but cannot assign roles; Reader can only view.",
    "ex": "Contributor at the subscription plus Reader on one resource group is effectively Contributor on that resource group too.",
    "vs": "Azure Policy controls what resources may look like; RBAC controls who may act. Microsoft Entra roles manage directory objects such as users, not Azure resources.",
    "test": "Know why a Contributor cannot grant access, and that adding Reader does not reduce a broader Contributor assignment.",
    "see": [
      "azure-policy",
      "managed-identity",
      "azure-management-group"
    ],
    "topics": [
      "ops"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:azure-rbac"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "azure-policy",
    "term": "Azure Policy",
    "full": "",
    "topic": "ops",
    "match": [
      "Azure Policy",
      "policy assignment",
      "policy definition"
    ],
    "short": "A service that evaluates resources against rules and can deny, audit, or change non-compliant ones.",
    "more": "Policy definitions are JSON rules with an effect such as deny, audit, modify, or deployIfNotExists. An assignment applies to a scope and all its children, and you can exclude subscopes. Existing resources are evaluated on a standard cycle every 24 hours and on assignment changes.",
    "ex": "The built-in Allowed Locations policy with effect Deny blocks a storage account in West Europe when only East US is allowed.",
    "vs": "RBAC decides who can act. Even an Owner cannot create a resource that a Deny policy blocks.",
    "test": "Say Policy is an explicit deny system: a more permissive assignment lower down does not override a deny above it; you change or exclude the denying assignment.",
    "see": [
      "azure-rbac",
      "azure-management-group",
      "azure-resource-group"
    ],
    "topics": [
      "ops"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:azure-policy"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "managed-identity",
    "term": "Managed identity",
    "full": "",
    "topic": "ops",
    "match": [
      "managed identity",
      "managed identities",
      "system-assigned",
      "user-assigned"
    ],
    "short": "An identity in Microsoft Entra ID that Azure manages for a resource, so code gets tokens without any stored credential.",
    "more": "A system-assigned identity is created with one resource, cannot be shared, and is deleted with it. A user-assigned identity is a standalone resource that many resources can share and must be deleted explicitly. Both are backed by a special service principal and are authorized with Azure RBAC.",
    "ex": "A VM's user-assigned identity gets Storage Blob Data Reader on a storage account, and the Python code uses Azure.Identity to read blobs with no key in config.",
    "vs": "A service principal for a registered app usually needs a secret or certificate that you rotate; a managed identity has no credential you can see.",
    "test": "Pick user-assigned when many resources share access or resources are recycled often; say managed identity removes secret rotation outages.",
    "see": [
      "entra-service-principal",
      "azure-key-vault",
      "azure-rbac"
    ],
    "topics": [
      "ops"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:managed-identity"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "entra-service-principal",
    "term": "Service principal",
    "full": "",
    "topic": "ops",
    "match": [
      "service principal",
      "service principals"
    ],
    "short": "The identity of an application or managed identity inside one Microsoft Entra tenant.",
    "more": "There are three types: application, managed identity, and legacy. An application service principal is the local instance of an app registration in a tenant. A managed identity's service principal has no app object and cannot be edited directly.",
    "ex": "A CI pipeline signs in as the service principal of an app registration and deploys Bicep to a resource group where it holds Contributor.",
    "vs": "The application object is the global template in the home tenant; the service principal is the per-tenant instance that receives role assignments.",
    "test": "Say role assignments go to the service principal, and prefer a managed identity when the code runs on Azure.",
    "see": [
      "managed-identity",
      "azure-rbac",
      "azure-key-vault"
    ],
    "topics": [
      "ops"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:entra-service-principal"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "azure-key-vault",
    "term": "Azure Key Vault",
    "full": "",
    "topic": "ops",
    "match": [
      "Azure Key Vault",
      "Key Vault",
      "key vault"
    ],
    "short": "A managed store for secrets, encryption keys, and TLS certificates.",
    "more": "Callers authenticate with Microsoft Entra ID. Authorization uses Azure RBAC or Key Vault access policies; RBAC covers both managing vaults and reading their data, while access policies cover only data. Microsoft calls access policies legacy and recommends Azure RBAC, which is the default for new vaults since Key Vault API version 2026-02-01 (checked 2026-12-23). You can send vault logs to Azure Monitor logs, a storage account, or an event hub.",
    "ex": "A database connection string lives in Key Vault, and the app reads it by URI with its managed identity instead of keeping it in code.",
    "vs": "A managed identity removes the need for a secret; Key Vault stores the secrets you still need, such as a third-party API key.",
    "test": "Explain the pairing: managed identity to reach Key Vault, Key Vault for secrets that cannot be replaced by Entra authentication.",
    "see": [
      "managed-identity",
      "entra-service-principal",
      "azure-private-endpoint"
    ],
    "topics": [
      "ops"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:azure-key-vault"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "network-security-group",
    "term": "Network security group",
    "full": "NSG",
    "topic": "ops",
    "match": [
      "network security group",
      "network security groups",
      "NSG",
      "NSGs"
    ],
    "short": "A set of allow and deny rules that filter traffic to and from Azure resources in a virtual network.",
    "more": "Each rule has a priority from 100 to 4096; lower numbers are processed first and processing stops at the first match. Default rules at 65000, 65001, and 65500 allow virtual network traffic, allow Azure Load Balancer probes, and deny everything else inbound. NSGs are stateful, so return traffic for an allowed flow needs no extra rule.",
    "ex": "Allow 1433 from 10.0.1.0/24 at priority 140 and deny 1433 from Any at 150, so only the app subnet reaches SQL Server.",
    "vs": "The storage firewall filters requests at the storage account's public endpoint; an NSG filters packets in your virtual network.",
    "test": "Read a rule table and find the first match; know that removing an allow rule does not cut existing connections, only new ones.",
    "see": [
      "azure-service-endpoint",
      "azure-private-endpoint",
      "dai-availability-zone"
    ],
    "topics": [
      "ops"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:network-security-group"
    ],
    "imp": {
      "data-ai": "skip"
    }
  },
  {
    "id": "azure-private-endpoint",
    "term": "Private endpoint",
    "full": "",
    "topic": "ops",
    "match": [
      "private endpoint",
      "private endpoints",
      "Private Link"
    ],
    "short": "A network interface with a private IP from your virtual network that connects privately to a service through Azure Private Link.",
    "more": "Peered virtual networks and on-premises networks over VPN or ExpressRoute can reach it. DNS for the service name must resolve to the private IP, usually through a private DNS zone. Each subresource needs its own endpoint, for example blob and file on a storage account. A private endpoint does not necessarily restrict public access by itself.",
    "ex": "stlakeprod.blob.core.windows.net resolves to 10.20.4.5, a private endpoint in the hub virtual network, for analysts on the site-to-site VPN.",
    "vs": "A service endpoint keeps the service on its public IP and only works from Azure subnets; a private endpoint gives the service a private IP in your network.",
    "test": "Mention DNS first when a private endpoint does not work, and that Microsoft recommends private endpoints over service endpoints.",
    "see": [
      "azure-service-endpoint",
      "network-security-group",
      "azure-key-vault"
    ],
    "topics": [
      "ops"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:azure-private-endpoint"
    ],
    "imp": {
      "data-ai": "skip"
    }
  },
  {
    "id": "azure-service-endpoint",
    "term": "Service endpoint",
    "full": "",
    "topic": "ops",
    "match": [
      "service endpoint",
      "service endpoints"
    ],
    "short": "A subnet setting that sends traffic to an Azure service over the Azure backbone with the subnet's private address as the source.",
    "more": "After you enable it, the service can allow that subnet with a virtual network rule. DNS still resolves to the service's public IP addresses. Service endpoints cannot be used for traffic from on-premises networks. On a storage account with network rules, a subnet without a rule receives a 403 error.",
    "ex": "Enable Microsoft.Storage on snet-etl, then add a virtual network rule for vnet-data/snet-etl on the storage account.",
    "vs": "A private endpoint gives the service a private IP and works from on-premises; a service endpoint does neither.",
    "test": "Explain a storage 403 from one subnet: the account's network rules do not include that subnet. Also note IP rules for that subnet stop applying once its service endpoint is on.",
    "see": [
      "azure-private-endpoint",
      "network-security-group",
      "azure-resource-group"
    ],
    "topics": [
      "ops"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:azure-service-endpoint"
    ],
    "imp": {
      "data-ai": "skip"
    }
  },
  {
    "id": "log-analytics-workspace",
    "term": "Log Analytics workspace",
    "full": "",
    "topic": "ops",
    "match": [
      "Log Analytics workspace",
      "Log Analytics",
      "KQL",
      "Kusto Query Language"
    ],
    "short": "The store for Azure Monitor Logs, queried with Kusto Query Language (KQL).",
    "more": "Azure Monitor keeps metrics in a time-series database that suits fast alerting, and logs in a Log Analytics workspace that suits root-cause analysis. Log Analytics is the portal tool where you write and test queries. Log search alert rules run a query on a schedule.",
    "ex": "`AzureActivity | where CategoryValue == \"Administrative\"` lists management operations exported from the activity log.",
    "vs": "Metrics are numbers sampled at regular intervals; logs are timestamped records with structured or free-form text.",
    "test": "Say metrics for fast detection and logs for diagnosis, and be able to read a simple `where` and `summarize` query.",
    "see": [
      "azure-activity-log",
      "azure-action-group",
      "azure-resource-health"
    ],
    "topics": [
      "ops"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:log-analytics-workspace"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "azure-action-group",
    "term": "Action group",
    "full": "",
    "topic": "ops",
    "match": [
      "action group",
      "action groups",
      "alert rule",
      "alert rules"
    ],
    "short": "The list of notifications and automated actions that run when an Azure Monitor alert or budget fires.",
    "more": "An alert rule combines the resources to watch, the signal, and the conditions; when the conditions are met, the alert triggers its action group. Actions include email, SMS, push, Automation runbooks, Azure Functions, Logic Apps, ITSM, webhooks, and event hubs. Alert processing rules can suppress or add action groups, for example during maintenance.",
    "ex": "ag-oncall sends SMS to the on-call phone and posts to a webhook; the CPU alert and the budget alert both use it.",
    "vs": "Activity log alerts are always stateless and fire every time; a stateful alert fires once and not again until its condition resolves.",
    "test": "When an alert never notified anyone, check the rule fired first, then the action group, then any alert processing rule that suppressed it.",
    "see": [
      "log-analytics-workspace",
      "azure-budget",
      "azure-activity-log"
    ],
    "topics": [
      "ops"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:azure-action-group"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "azure-activity-log",
    "term": "Activity log",
    "full": "",
    "topic": "ops",
    "match": [
      "activity log",
      "Activity Log"
    ],
    "short": "The Azure Monitor record of control plane operations: who created, changed, or deleted what, and when.",
    "more": "Entries are collected by default and kept for 90 days. Export them with a diagnostic setting to a Log Analytics workspace (table AzureActivity), storage, or an event hub to keep them longer. It does not usually capture reads, and requests rejected at authentication or authorization create no entry.",
    "ex": "Filter the activity log by Operation and Event initiated by to find who deleted an NSG rule last night.",
    "vs": "Resource logs record data plane operations, such as getting a secret from a key vault, and need a diagnostic setting.",
    "test": "For who changed what, say activity log; for anything older than 90 days, say you need an export set up in advance.",
    "see": [
      "log-analytics-workspace",
      "azure-action-group",
      "azure-resource-health"
    ],
    "topics": [
      "ops"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:azure-activity-log"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "azure-resource-health",
    "term": "Resource Health",
    "full": "",
    "topic": "ops",
    "match": [
      "Resource Health",
      "Service Health",
      "Azure Service Health"
    ],
    "short": "The view of one resource's current and past health: Available, Unavailable, Unknown, or Degraded.",
    "more": "Unavailable can come from a platform event, such as maintenance or an unplanned host reboot, or a non-platform event, such as a user stopping a VM. Unknown means no data for more than 10 minutes, common for deallocated VMs. Service Health is the wider view of service communications (outages, planned maintenance, and health advisories) for the services and regions you use.",
    "ex": "vm-etl-02 shows Unavailable with a non-platform event, so someone stopped it; Azure is not at fault.",
    "vs": "Azure status is the global public page; Service Health is personalized to your services and regions; Resource Health is per resource.",
    "test": "In an incident, check Service Health and Resource Health early to decide whether the problem is Azure or your own change.",
    "see": [
      "azure-activity-log",
      "azure-action-group",
      "dai-availability-zone"
    ],
    "topics": [
      "ops"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:azure-resource-health"
    ],
    "imp": {
      "data-ai": "skip"
    }
  },
  {
    "id": "dai-availability-zone",
    "term": "Availability zone",
    "full": "",
    "topic": "ops",
    "match": [
      "availability zone",
      "availability zones",
      "zone-redundant"
    ],
    "short": "A separate group of datacenters within an Azure region with its own power, cooling, and networking.",
    "more": "Zone-redundant resources are spread across zones by the service; zonal resources sit in one zone you choose. Round-trip latency between zones targets under about 2 milliseconds. Zones do not protect against a full-region outage, so mission-critical workloads also consider a second region.",
    "ex": "A zone-redundant storage account keeps serving data when one zone in East US 2 fails.",
    "vs": "A region is a geographic area that contains the zones; protecting against a region outage needs multi-region design or restore from backup.",
    "test": "Say production should use multiple zones where the region supports them, and that zones are not a disaster recovery plan for a region loss.",
    "see": [
      "azure-resource-health",
      "azure-budget",
      "blameless"
    ],
    "topics": [
      "ops"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:availability-zone"
    ],
    "imp": {
      "data-ai": "skip"
    }
  },
  {
    "id": "azure-budget",
    "term": "Budget",
    "full": "",
    "topic": "ops",
    "match": [
      "Azure budget",
      "cost budget",
      "budget alert",
      "budget alerts"
    ],
    "short": "A Cost Management setting that sends alerts when actual or forecasted spending passes thresholds you set.",
    "more": "Budgets never stop resources or consumption on their own. Cost data typically arrives within 8 to 24 hours (up to 72 hours on pay-as-you-go accounts, checked 2026-12-23) and budgets are evaluated every 24 hours. At subscription and resource group scope a budget can call an action group to run automation, such as a runbook that stops VMs.",
    "ex": "A $2,000 monthly budget with actual alerts at 50% and 80% and a forecasted alert at 100%, calling ag-finops.",
    "vs": "Azure Advisor gives recommendations to reduce spending; a budget only watches totals against a limit.",
    "test": "State plainly that a budget is a notification, not a spending cap, and that alerts lag real spending.",
    "see": [
      "azure-action-group",
      "dai-availability-zone",
      "arm-what-if"
    ],
    "topics": [
      "ops"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:azure-budget"
    ],
    "imp": {
      "data-ai": "skip"
    }
  },
  {
    "id": "arm-what-if",
    "term": "What-if operation",
    "full": "",
    "topic": "ops",
    "match": [
      "what-if",
      "deployment what-if"
    ],
    "short": "A Resource Manager preview that shows how resources would change if you deployed a Bicep file or ARM template, without changing anything.",
    "more": "Change types include Create, Delete, Modify, NoChange, Ignore, Deploy, and NoEffect. Delete appears only for complete mode JSON template deployments. Output can include noise, such as properties shown as removed that the service sets by default.",
    "ex": "`az deployment group create --confirm-with-what-if` shows the changes and asks before it deploys.",
    "vs": "Bicep and ARM templates are Azure's native infrastructure as code; Terraform with the azurerm provider is the common third-party option.",
    "test": "Say you review what-if before production deploys, and that an empty or successful what-if alone is not proof the deployment is safe.",
    "see": [
      "azure-resource-manager",
      "azure-resource-group",
      "azure-policy"
    ],
    "topics": [
      "ops"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:arm-what-if"
    ],
    "imp": {
      "data-ai": "less"
    }
  }
]);
