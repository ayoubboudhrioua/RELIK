# RELIK database

RELIK keeps its data in one SQLite file, `server/data/relik.sqlite`. The file is created and filled in the first time the API starts, and it is not in Git.

## Tables

```mermaid
erDiagram
  users ||--o{ sessions : "signs in with"
  users ||--o{ collection_items : "owns"
  objects |o--o{ collection_items : "is saved as"
  categories ||--o{ objects : "groups"
  periods ||..o{ objects : "covers the year of"

  users {
    INTEGER id PK
    TEXT email UK "lowercase"
    TEXT name
    TEXT password_hash "scrypt, salt:hash"
    TEXT created_at
  }
  sessions {
    TEXT token_hash PK "SHA-256"
    INTEGER user_id FK
    TEXT created_at
    TEXT expires_at "30 days later"
  }
  categories {
    TEXT name PK
    INTEGER position
  }
  periods {
    TEXT id PK
    TEXT label
    INTEGER from_year
    INTEGER to_year
    INTEGER position
  }
  objects {
    TEXT id PK
    TEXT accession UK
    TEXT name
    TEXT maker
    INTEGER year
    TEXT year_label
    TEXT category FK
    TEXT image
    TEXT alt_image "optional"
    TEXT story
    TEXT sample_condition "fictional"
    INTEGER has_full_logbook "0 or 1"
    TEXT created_at
  }
  collection_items {
    TEXT id PK "UUID"
    INTEGER user_id FK
    TEXT object_id FK "optional"
    TEXT name
    TEXT maker
    INTEGER year "optional"
    TEXT category
    TEXT status "4 values"
    TEXT condition
    TEXT story
    INTEGER is_sample "0 or 1"
    TEXT created_at
    TEXT updated_at
  }
```

| Table               | What it holds                                                                                                 |
| ------------------- | ------------------------------------------------------------------------------------------------------------- |
| `users`             | One row per account. The email is unique whatever its case; the password is only kept as a scrypt hash         |
| `sessions`          | One row per sign-in. Deleted at sign-out, with the account, or after 30 days                                   |
| `categories`        | The archive categories, in display order                                                                      |
| `periods`           | The archive periods (70s, 80s…) with their first and last year                                                |
| `objects`           | The archive: one row per device, copied from `src/data/relik-seed-data.json`                                  |
| `collection_items`  | The visitors' own objects, saved from the archive (`object_id` set) or typed in by hand (`object_id` empty)   |
| `schema_migrations` | Which migration files this database has already received                                                      |

Dates are ISO 8601 text in UTC, which sorts in the right order. SQLite has no booleans, so yes/no columns hold 0 or 1.

## Choices worth explaining

- **The period is not stored on an object.** It follows from the year, so a query joins `periods` on it. The dotted line in the diagram is that link: it is not a foreign key.
- **An item copies the name, maker and year of its archive object.** It is the visitor's own Logbook: they can edit it without changing the archive, and it survives if the archive object is removed (`ON DELETE SET NULL`).
- **Deleting a user deletes their sessions and items** (`ON DELETE CASCADE`).
- **The database enforces the rules too.** `UNIQUE`, `CHECK` and foreign keys hold even if the code has a bug. When two people register the same email at the same moment, the `UNIQUE` constraint picks one and the other gets the usual `409`.
- **Raw session tokens are never stored.** Someone who copies the file cannot use it to sign in as a visitor.

## Where the code is

- `server/migrations/*.sql`: the schema. Each file runs once, in order, inside a transaction. To change the schema, add `002_something.sql`; never edit a file that has already run.
- `server/repositories/*.js`: every query, always parameterized. Routes contain no SQL.
- `server/seed.js`: runs at every start. It adds new objects from the JSON file and updates known ones, so running it twice changes nothing.
- `server/import-json.js`: imports an old `server/data/db.json` once, then renames it `db.json.imported`.

## Commands

| Command                                  | Effect                                                                         |
| ---------------------------------------- | ------------------------------------------------------------------------------ |
| `npm run db:seed`                        | Creates the database if needed, then adds or updates the archive                |
| `npm run db:reset`                       | Erases everything, accounts included, then fills in the archive and demo account |
| `node server/index.js --db other.sqlite` | Uses another file                                                              |
| `node server/index.js --fresh`           | Starts from an empty database (used by the browser tests)                      |

The database runs in WAL mode, so two extra files (`-wal` and `-shm`) sit next to it while the API is running. To back it up, stop the API first, then copy the files.

## Why SQLite rather than MongoDB?

- **The data is relational.** Users own items, items point to objects, objects belong to categories. Foreign keys describe that directly; in MongoDB the application code would have to keep those links correct.
- **The shape is known.** Every object has the same fields, so MongoDB's flexible documents would bring little.
- **Nothing to install.** MongoDB needs a server or an online account. SQLite comes with `npm install`, so the project still starts with two commands.
- **Tests are fast.** Each test opens its own database in memory (`:memory:`).

The limit: SQLite lets one process write at a time and lives on one machine. That is plenty for this project. A site running on several servers would need something like PostgreSQL, and only `server/db.js`, `server/migrations/` and `server/repositories/` would change.
