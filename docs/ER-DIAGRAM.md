# Entity Relationship Diagram

```mermaid
erDiagram
  USERS ||--o{ BOOKMARKS : saves
  RIGHTS ||--o{ RIGHT_CATEGORIES : mapped
  CATEGORIES ||--o{ RIGHT_CATEGORIES : contains
  SCHEMES ||--o{ SCHEME_CATEGORIES : mapped
  CATEGORIES ||--o{ SCHEME_CATEGORIES : contains
  USERS {
    int user_id PK
    string full_name
    string email UK
    string password
    string phone
    string role
  }
  CATEGORIES {
    int category_id PK
    string category_name UK
    string category_name_kn
    string description
    string description_kn
  }
  RIGHTS {
    int right_id PK
    string title_en UK
    string title_kn
    string legal_reference
    string official_source
    date last_reviewed
  }
  SCHEMES {
    int scheme_id PK
    string scheme_name_en UK
    string scheme_name_kn
    string scheme_type
    string official_source
    date last_reviewed
  }
  RIGHT_CATEGORIES {
    int right_id PK,FK
    int category_id PK,FK
  }
  SCHEME_CATEGORIES {
    int scheme_id PK,FK
    int category_id PK,FK
  }
  BOOKMARKS {
    int bookmark_id PK
    int user_id FK
    string item_type
    int item_id
  }
```
Bookmarks are polymorphic: item_type determines whether item_id references a right or scheme. The API checks existence and removes bookmarks in the same transaction as deleting their target. The mapping tables implement many-to-many relationships. Full column definitions are in database/schema.sql.

The additional `feedback` table stores contact form messages independently (feedback_id PK, name, email, subject, message, status, created_at). No account is required to submit feedback.
