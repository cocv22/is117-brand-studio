PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS orders (
    order_id INTEGER PRIMARY KEY,
    reference TEXT NOT NULL UNIQUE,
    created_at TEXT NOT NULL
        DEFAULT CURRENT_TIMESTAMP,
    total_cents INTEGER NOT NULL
        CHECK (total_cents >= 2800)
) STRICT;

CREATE TABLE IF NOT EXISTS order_items (
    item_id INTEGER PRIMARY KEY,
    order_id INTEGER NOT NULL,

    design TEXT NOT NULL
        CHECK (design IN ('fight', 'dream', 'fly')),

    ink_color TEXT NOT NULL
        CHECK (ink_color IN
            ('white', 'crimson', 'gold', 'skyblue')),

    finish TEXT NOT NULL
        CHECK (finish IN ('matte', 'shine')),

    size TEXT NOT NULL
        CHECK (size IN ('S', 'M', 'L', 'XL')),

    quantity INTEGER NOT NULL
        CHECK (quantity BETWEEN 1 AND 99),

    unit_price_cents INTEGER NOT NULL
        CHECK (unit_price_cents = 2800),

    CHECK (ink_color != 'white' OR finish = 'matte'),

    FOREIGN KEY (order_id)
        REFERENCES orders(order_id)
        ON DELETE CASCADE
) STRICT;
