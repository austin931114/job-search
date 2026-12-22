// Term cards, primary topic Deployment troubleshooting practice. Their sources are in the study guide section of the topic.
// Fields: as in the other term files, plus imp (how important the item is for a role: more, less or skip).
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "stopped-reason",
    "term": "Stopped reason",
    "topic": "deploytrouble",
    "match": [
      "stopped reason",
      "stoppedReason"
    ],
    "short": "The ECS field that says why a task stopped.",
    "more": "Read it with each container's exit code first, when tasks stop right after starting.",
    "ex": "Essential container in task exited.",
    "vs": "Service events describe the deployment as a whole.",
    "test": "`aws ecs describe-tasks` shows it.",
    "see": [
      "cannot-pull",
      "task-definition"
    ],
    "topics": [
      "deploytrouble"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-deploy:stopped-reason"
    ]
  },
  {
    "id": "progress-deadline",
    "term": "ProgressDeadlineExceeded",
    "topic": "deploytrouble",
    "match": [
      "ProgressDeadlineExceeded",
      "progress deadline"
    ],
    "short": "The reason Kubernetes gives when a Deployment's rollout has not made progress in time.",
    "more": "The default deadline is 600 seconds. Kubernetes only reports it. You decide whether to undo the rollout or fix forward.",
    "ex": "New pods are stuck in Pending, so the rollout cannot progress.",
    "vs": "A deployment tool, such as a pipeline step, can roll back when it sees this.",
    "test": "Plain Kubernetes has no automatic rollback.",
    "see": [
      "k8s-deployment"
    ],
    "topics": [
      "deploytrouble"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-deploy:progress-deadline"
    ]
  }
]);
