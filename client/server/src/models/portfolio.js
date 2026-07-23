import mongoose from 'mongoose';

const common = { timestamps: true, versionKey: false, strict: true };
const imageSchema = new mongoose.Schema({ mediaId: mongoose.Schema.Types.ObjectId, alt: { type: String, trim: true } }, { _id: false });

export const Profile = mongoose.model('Profile', new mongoose.Schema({
  name: { type: String, required: true, trim: true }, title: { type: String, required: true, trim: true },
  shortBio: { type: String, required: true, trim: true }, bio: { type: String, trim: true },
  email: { type: String, required: true, lowercase: true, trim: true }, location: String,
  availability: { type: String, default: 'available' }, avatar: imageSchema, socialLinks: { type: Map, of: String },
  resumeUrl: String, seo: { title: String, description: String, image: imageSchema }, active: { type: Boolean, default: true },
}, common));

export const Project = mongoose.model('Project', new mongoose.Schema({
  title: { type: String, required: true, trim: true }, slug: { type: String, required: true, unique: true, index: true },
  excerpt: { type: String, required: true, trim: true }, description: String, cover: imageSchema, gallery: [imageSchema],
  technologies: [{ type: String, trim: true }], category: { type: String, index: true }, liveUrl: String, repositoryUrl: String,
  role: String, responsibilities: [String], outcomes: [String], featured: { type: Boolean, default: false, index: true },
  published: { type: Boolean, default: true, index: true }, displayOrder: { type: Number, default: 0, index: true }, seo: { title: String, description: String },
}, common));

export const Experience = mongoose.model('Experience', new mongoose.Schema({
  company: { type: String, required: true, trim: true }, position: { type: String, required: true, trim: true }, location: String,
  employmentType: String, startDate: { type: Date, required: true }, endDate: Date, current: { type: Boolean, default: false },
  summary: String, responsibilities: [String], technologies: [String], displayOrder: { type: Number, default: 0, index: true },
}, common));

export const Skill = mongoose.model('Skill', new mongoose.Schema({
  name: { type: String, required: true, trim: true }, category: { type: String, required: true, index: true }, proficiency: String,
  icon: String, displayOrder: { type: Number, default: 0, index: true }, visible: { type: Boolean, default: true },
}, common));

export const BlogPost = mongoose.model('BlogPost', new mongoose.Schema({
  title: { type: String, required: true, trim: true }, slug: { type: String, required: true, unique: true, index: true },
  excerpt: { type: String, required: true }, content: { type: String, required: true }, cover: imageSchema, author: String,
  tags: [{ type: String, index: true }], readingTime: Number, published: { type: Boolean, default: false, index: true },
  publishedAt: Date, seo: { title: String, description: String, canonicalUrl: String },
}, common));

export const ContactMessage = mongoose.model('ContactMessage', new mongoose.Schema({
  name: { type: String, required: true, trim: true }, email: { type: String, required: true, lowercase: true, trim: true },
  subject: { type: String, required: true, trim: true }, message: { type: String, required: true, trim: true },
  status: { type: String, enum: ['new', 'read', 'replied', 'archived'], default: 'new', index: true }, source: String,
  ipHash: String, userAgent: String, processedAt: Date,
}, common));