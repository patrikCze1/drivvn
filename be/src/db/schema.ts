export const CREATE_COLOUR_TABLE = `
  CREATE TABLE IF NOT EXISTS colour (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL
  )
`;

export const SEED_COLOURS = `
  INSERT OR IGNORE INTO colour (id, name) VALUES
    (1, 'Red'),
    (2, 'Blue'),
    (3, 'White'),
    (4, 'Black')
`;

export const CREATE_CAR_TABLE = `
  CREATE TABLE IF NOT EXISTS car (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    make TEXT NOT NULL,
    model TEXT NOT NULL,
    build_date TEXT NOT NULL,
    colour_id INTEGER NOT NULL,
    FOREIGN KEY (colour_id) REFERENCES colour(id)
  )
`;
