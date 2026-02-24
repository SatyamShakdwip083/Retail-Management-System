# FashionHub Retail - Flexibility Guide

## 1. Configuration Flexibility

### Environment Variables
All key settings can be overridden via environment variables:

| Variable | Description | Default |
|----------|-------------|---------|
| `SERVER_PORT` | Backend port | 8080 |
| `MYSQL_HOST`, `MYSQL_PORT`, `MYSQL_DATABASE` | Database connection | localhost:3306/fashionhub_retail |
| `MYSQL_USER`, `MYSQL_PASSWORD` | DB credentials | root/root |
| `JWT_SECRET`, `JWT_EXPIRATION_MS` | Auth | (see application.yml) |
| `SPRING_PROFILES_ACTIVE` | Profile (dev, prod, h2) | (none) |
| `RATE_LIMIT_ENABLED`, `RATE_LIMIT_RPM` | API rate limit | true, 100 |
| `SWAGGER_ENABLED` | Swagger UI | true |

### Profiles
- **dev** – Verbose logging, SQL shown
- **prod** – Secure defaults, ddl-auto=validate
- **h2** – In-memory H2 (no MySQL needed)

## 2. RBAC Flexibility

- **DB-driven roles**: `roles`, `permissions`, `role_permissions` tables
- **Store-scoped roles**: `user_store_assignments` links users to stores
- Add new roles/permissions in DB without code changes

## 3. Architecture Flexibility

- **Domain events**: `DomainEvent`, `OrderCreatedEvent` – extend for auditing/integrations
- **Integration providers**: `IntegrationProvider`, `NotificationProvider` – implement and register as `@Component` to plug in email, SMS, payment, etc.

## 4. Deployment Flexibility

### Docker
```bash
docker-compose up -d
```
- `mysql` – Database
- `backend` – Spring Boot API
- `frontend` – Nginx serving React app

### Env file
Copy `.env.example` to `.env` and customize.

## 5. Data Flexibility

- **Flyway** migrations in `db/migration/` – add `V2__...sql`, `V3__...sql` for incremental changes
- **H2 profile** for local dev without MySQL: `-Dspring.profiles.active=h2`

## 6. UI Flexibility

- **Themes**: `src/config/theme.js` – `themes.default`, `themes.ocean`, etc. Use `setTheme('ocean')` to switch
- **i18n**: `src/config/i18n.js` – `messages.en`, `messages.hi`. Use `t(locale, 'nav.dashboard')` for translations

## 7. API Flexibility

- **Swagger UI**: `/swagger-ui.html` (when running)
- **OpenAPI spec**: `/v3/api-docs`
- **Rate limiting**: Configurable per-IP via `app.rate-limit.*`
- **API versioning**: Structure supports `/api/v1/` prefix for future versions

## Quick Commands

```bash
# Run with MySQL (default)
mvn spring-boot:run

# Run with H2 (no MySQL)
mvn spring-boot:run -Dspring-boot.run.profiles=h2

# Run with dev profile
SPRING_PROFILES_ACTIVE=dev mvn spring-boot:run

# Full stack with Docker
docker-compose up -d
```
