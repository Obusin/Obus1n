import express from 'express';
import Project from '../models/Project.js';

const router = express.Router();

// Sample projects data (fallback if no DB)
const sampleProjects = [
  {
    id: '1',
    title: 'Epic Adventure Quest',
    description: 'An immersive RPG experience with custom combat systems, quest mechanics, and a vast open world to explore. Features advanced AI enemies and dynamic weather systems.',
    shortDescription: 'Immersive RPG with custom combat and vast open world exploration',
    imageUrl: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=800',
    thumbnailUrl: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=800',
    gameUrl: 'https://www.roblox.com/games/example1',
    videoUrl: 'https://www.youtube.com/embed/ScMzIvxBSi4',
    videoType: 'youtube',
    duration: '3:45',
    technologies: ['Lua', 'Roblox Studio', 'Custom AI', 'DataStore2'],
    features: ['Custom Combat System', 'Quest System', 'Dynamic Weather', 'AI Enemies'],
    stats: { visits: 1500000, likes: 125000, favorites: 45000 },
    category: 'RPG',
    featured: true,
    order: 1
  },
  {
    id: '2',
    title: 'Mega Tycoon Empire',
    description: 'Build and manage your business empire in this engaging tycoon game. Features automated production, upgrades, and competitive leaderboards.',
    shortDescription: 'Build your business empire with automated production systems',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800',
    thumbnailUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800',
    gameUrl: 'https://www.roblox.com/games/example2',
    videoUrl: 'https://www.youtube.com/embed/ysz5u1oUpqs',
    videoType: 'youtube',
    duration: '4:20',
    technologies: ['Lua', 'Roblox Studio', 'ProfileService', 'ReplicatedStorage'],
    features: ['Automated Production', 'Upgrade System', 'Leaderboards', 'Team Building'],
    stats: { visits: 2300000, likes: 180000, favorites: 67000 },
    category: 'Tycoon',
    featured: true,
    order: 2
  },
  {
    id: '3',
    title: 'Speed Simulator X',
    description: 'Race through stunning environments, collect speed boosts, and compete with friends. Features smooth movement mechanics and vibrant visual effects.',
    shortDescription: 'Fast-paced racing with stunning visuals and smooth mechanics',
    imageUrl: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800',
    thumbnailUrl: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800',
    gameUrl: 'https://www.roblox.com/games/example3',
    videoUrl: 'https://player.vimeo.com/video/76979871',
    videoType: 'vimeo',
    duration: '2:58',
    technologies: ['Lua', 'Roblox Studio', 'TweenService', 'Particle Effects'],
    features: ['Smooth Movement', 'Speed Boosts', 'Multiplayer Racing', 'Visual Effects'],
    stats: { visits: 980000, likes: 89000, favorites: 32000 },
    category: 'Simulator',
    featured: false,
    order: 3
  }
];

// GET all projects
router.get('/', async (req, res) => {
  try {
    // Try to get from database
    if (Project.db && Project.db.readyState === 1) {
      const projects = await Project.find().sort({ order: 1, createdAt: -1 });
      res.json(projects);
    } else {
      // Fallback to sample data
      res.json(sampleProjects);
    }
  } catch (error) {
    console.error('Error fetching projects:', error);
    res.json(sampleProjects);
  }
});

// GET featured projects
router.get('/featured', async (req, res) => {
  try {
    if (Project.db && Project.db.readyState === 1) {
      const projects = await Project.find({ featured: true }).sort({ order: 1 });
      res.json(projects);
    } else {
      res.json(sampleProjects.filter(p => p.featured));
    }
  } catch (error) {
    console.error('Error fetching featured projects:', error);
    res.json(sampleProjects.filter(p => p.featured));
  }
});

// GET single project
router.get('/:id', async (req, res) => {
  try {
    if (Project.db && Project.db.readyState === 1) {
      const project = await Project.findById(req.params.id);
      if (!project) {
        return res.status(404).json({ message: 'Project not found' });
      }
      res.json(project);
    } else {
      const project = sampleProjects.find(p => p.id === req.params.id);
      if (!project) {
        return res.status(404).json({ message: 'Project not found' });
      }
      res.json(project);
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST new project (admin only - add auth later)
router.post('/', async (req, res) => {
  try {
    if (Project.db && Project.db.readyState === 1) {
      const project = new Project(req.body);
      const newProject = await project.save();
      res.status(201).json(newProject);
    } else {
      res.status(503).json({ message: 'Database not connected' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

export default router;

