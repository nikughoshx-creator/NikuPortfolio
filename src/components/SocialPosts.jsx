import React from 'react';
import './SocialPosts.css';

const posts = [
  {
    platform: 'LinkedIn',
    title: 'Hackathon Victory! at IIT Guwahati',
    type: 'image',
  imageUrl: '/images/linkedin-post.jpeg',
  postLink: 'https://www.linkedin.com/posts/niku-ghosh-a7b481242_hacktheplanet-plasticfreefuture-worldenvironmentday-activity-7338261855108255744-RrCJ?utm_source=share&utm_medium=member_android&rcm=ACoAADw55L8Bbh0HjIFlNy5V-0OSE0BdQ_YtND4',
  },
  
    {
  platform: 'Instagram',
  title: 'Meet with Dr. Mansukh Mandaviya',
  type: 'image',
  imageUrl: '/images/instagram-post.jpeg',
  postLink: 'https://www.instagram.com/p/DE0CEtaPEtsmDd0X3JwibtaC-BptrGNfgnsYvE0/?igsh=YjEwcnhzNjd6Yzcy',
},

  {
    platform: 'Facebook',
    title: 'Spoke at Govt. of Assam X HDFC Bank',
    type: 'image',
  imageUrl: '/images/Fb-post.jpeg',
  postLink: 'https://www.facebook.com/share/p/1AskLzSVDJ/?mibextid=oFDknk',
  },
];

function SocialPosts() {
  return (
    <div className="social-posts-container">
      <h3 className="social-title">My Featured Social Posts</h3>
      <div className="social-posts-row">
        {posts.map((post, index) => (
          <div className="social-card" key={index}>
            <h4>{post.title}</h4>

            {/* ✅ EMBED iframe post */}
            {post.type === 'embed' && post.embedUrl && (
              <iframe
                src={post.embedUrl}
                title={post.platform}
                loading="lazy"
                width="100%"
                height="400"
                style={{ border: 'none', borderRadius: '8px' }}
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture"
                allowFullScreen
              ></iframe>
            )}

            {/* 📸 IMAGE + Link fallback for Instagram */}
            {post.type === 'image' && post.imageUrl && (
              <>
                <img
                  src={post.imageUrl}
                  alt={post.title}
                  className="social-image"
                />
                <a href={post.postLink} target="_blank" rel="noopener noreferrer">
                  View Post on {post.platform}
                </a>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default SocialPosts;
