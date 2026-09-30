# ProjectMate — Entity Relationship Diagram

```mermaid
erDiagram
  User ||--o| Profile : has
  User ||--o{ UserSkill : has
  Skill ||--o{ UserSkill : "rated in"
  User ||--o{ UserInterest : has
  Interest ||--o{ UserInterest : tagged
  User ||--o{ Project : leads
  Project ||--o{ ProjectRequiredSkill : requires
  Skill ||--o{ ProjectRequiredSkill : "required as"
  Project ||--o{ ProjectDomain : "in domain"
  Interest ||--o{ ProjectDomain : tagged
  Project ||--o{ TeamMember : has
  User ||--o{ TeamMember : "member as"
  Project ||--o{ ConnectionRequest : issues
  User ||--o{ ConnectionRequest : "sends/receives"
  ConnectionRequest ||--o| ChatRoom : opens
  ChatRoom ||--o{ Message : contains
  User ||--o{ Message : writes
  Project ||--o{ ProjectEvent : logs
  User ||--o{ RefreshToken : owns
```
