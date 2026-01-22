import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  shortDescription: {
    type: String,
    required: true,
    maxLength: 150
  },
  imageUrl: {
    type: String,
    required: true
  },
  thumbnailUrl: {
    type: String
  },
  gameUrl: {
    type: String
  },
  videoUrl: {
    type: String,
    required: true
  },
  videoType: {
    type: String,
    enum: ['youtube', 'vimeo', 'mp4'],
    default: 'youtube'
  },
  duration: {
    type: String
  },
  technologies: [{
    type: String
  }],
  features: [{
    type: String
  }],
  stats: {
    visits: Number,
    likes: Number,
    favorites: Number
  },
  category: {
    type: String,
    enum: ['Simulator', 'RPG', 'Adventure', 'Tycoon', 'Obby', 'Showcase', 'Other'],
    default: 'Other'
  },
  featured: {
    type: Boolean,
    default: false
  },
  order: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Index for sorting
projectSchema.index({ order: 1, createdAt: -1 });

export default mongoose.model('Project', projectSchema);

