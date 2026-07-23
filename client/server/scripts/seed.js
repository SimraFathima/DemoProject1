import { connectDatabase, closeDatabase } from '../src/config/database.js';
import { Profile } from '../src/models/portfolio.js';

await connectDatabase();
await Profile.findOneAndUpdate({ active: true }, {
  name: 'Your Name', title: 'Senior Software Engineer', shortBio: 'I design and build thoughtful digital products.',
  email: 'hello@example.com', availability: 'available', active: true,
}, { upsert: true, new: true, setDefaultsOnInsert: true });
await closeDatabase();
console.log('Database seeded');