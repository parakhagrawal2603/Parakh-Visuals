export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  thumbnail: string;
  videoUrl: string;
  tags: string[];
}

export const projects: Project[] = [
  {
    id: "1",
    title: "AI-Powered Brand Story",
    category: "AI Generated",
    description: "A cinematic brand video created using AI-generated visuals and voiceover.",
    thumbnail: "https://www.brafton.com/wp-content/uploads/2025/01/header-AI-Storytelling-for-Brands.png",
    videoUrl: "https://drive.google.com/file/d/18H-yxPoOB8dkL2B_oetmFEI_AjDk340u/preview",
    tags: ["AI", "Branding", "Cinematic"],
  },
  {
    id: "2",
    title: "Commercial Advertisement",
    category: "Commercial",
    description: "High-end commercial with sleek transitions and color grading for a Jewellery Shop.",
    thumbnail: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=600&h=400&fit=crop",
    videoUrl: "https://drive.google.com/file/d/1Si8LcZPLj1_tA9RhpReTWZoWX08NpDd9/preview",
    tags: ["Commercial", "Product", "Shop"],
  },
  {
    id: "3",
    title: "Viral Instagram Reel",
    category: "Reels",
    description: "Fast-paced Instagram reel for collage events.",
    thumbnail: "https://images.macrumors.com/t/jkfoi-AlDh8DC2jET480Y5aS0ow=/1600x0/article-new/2021/03/Instagram-Feature-2.jpg",
    videoUrl: "https://drive.google.com/file/d/1aOtnVRhfnGQ2qFG-ORzyikX-My19c-1E/preview",
    tags: ["Reels", "Social Media"],
  },
  {
    id: "4",
    title: "Online Course Explainer",
    category: "Educational",
    description: "Engaging explainer video with motion graphics for an online learning platform.",
    thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=400&fit=crop",
    videoUrl: "https://drive.google.com/file/d/1lNjffXpubpA92jp4b5uD8iiGJU-SachO/preview",
    tags: ["Educational", "Motion Graphics", "E-Learning"],
  },
  {
    id: "5",
    title: "Wedding Invitation Videos",
    category: "Invitation Videos",
    description: "High quality wedding invitation video for Indian wedding.",
    thumbnail: "https://d1csarkz8obe9u.cloudfront.net/posterpreviews/indian-wedding-invitation-traditional-weddin-design-template-8e27558f56973ac55f6788b2b5ceacc2_screen.jpg?ts=1749229526",
    videoUrl: "https://drive.google.com/file/d/1j7DNOWRz2AtupZvokfolJ9ajU5OBNB0Q/preview",
    tags: ["Wedding Videos", "Invitation"],
  },
  {
    id: "6",
    title: "Documentary Mini-Series",
    category: "Long-form",
    description: "A 3-part documentary series about Epstine Files with cinematic drone footage.",
    thumbnail: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=600&h=400&fit=crop",
    videoUrl: "https://drive.google.com/file/d/1ilEhyHXxg_fsvA9sSEQOxQ4lfQ3J0sp3/preview",
    tags: ["Documentary", "Cinematic", "Long-form"],
  },
];

export const categories = ["All", "AI Generated", "Commercial", "Reels", "Educational", "Podcast", "Long-form"];
