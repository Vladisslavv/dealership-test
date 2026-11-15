# Web Routes

The application provides CRUD functionality for Cars, Dealers, and Manufacturers.

### Cars

| Method | URI | Description |
|---|---|---|
| GET | `/cars` | List cars |
| GET | `/cars/create` | Create form |
| POST | `/cars` | Store car |
| GET | `/cars/{car}` | Show car |
| GET | `/cars/{car}/edit` | Edit form |
| PATCH | `/cars/{car}` | Update car |
| DELETE | `/cars/{car}` | Delete car |

### Dealers

| Method | URI | Description |
|---|---|---|
| GET | `/dealers` | List dealers |
| GET | `/dealers/create` | Create form |
| POST | `/dealers` | Store dealer |
| GET | `/dealers/{dealer}` | Show dealer |
| GET | `/dealers/{dealer}/edit` | Edit form |
| PATCH | `/dealers/{dealer}` | Update dealer |
| DELETE | `/dealers/{dealer}` | Delete dealer |

### Manufacturers

| Method | URI | Description                   |
|---|---|-------------------------------|
| GET | `/manufacturers` | List manufacturers            |
| GET | `/manufacturers/create` | Create form                   |
| POST | `/manufacturers` | Store manufacturer            |
| GET | `/manufacturers/{manufacturer}` | Show manufacturer             |
| GET | `/manufacturers/{manufacturer}/edit` | Edit form                     |
| PATCH | `/manufacturers/{manufacturer}` | Update manufacturer           |
| DELETE | `/manufacturers/{manufacturer}` | Delete manufacturer           |
| GET | `/manufacturers/{manufacturer}/dealers` | Attach dealer form            |
| POST | `/manufacturers/{manufacturer}/dealers` | Attach dealer to manufacturer |

## Database Seeders

The project includes seeders for:
- **Manufacturers** – 20 sample manufacturers.
- **Dealers** – 20 sample dealers with manufacturer associations.
- **Cars** – 20 sample cars.

Run migrations and seed the database:

```bash
php artisan migrate --seed
```

To reset the database and seed it again:

```bash
php artisan migrate:fresh --seed
```
