import { Component } from 'react';
import './Components/ContentRating.css';

class ContentRating extends Component {
  constructor(props) {
    super(props);
    this.state = {
      likes: 0,
      dislikes: 0,
      feedback: 'Rate this content to share your opinion.'
    };

    this.handleLike = this.handleLike.bind(this);
    this.handleDislike = this.handleDislike.bind(this);
  }

  handleLike() {
    this.setState((prevState) => ({
      likes: prevState.likes + 1,
      feedback: 'Thanks for liking this content!'
    }));
  }

  handleDislike() {
    this.setState((prevState) => ({
      dislikes: prevState.dislikes + 1,
      feedback: 'Thanks for your feedback. We will improve it.'
    }));
  }

  render() {
    const { likes, dislikes, feedback } = this.state;

    return (
      <div className="content-rating">
        <div className="rating-card">
          <p className="eyebrow">Interactive Review</p>
          <h1>Text Content Rating</h1>
          <p className="description">
            Tell us whether this article, video, or post was useful and engaging.
          </p>

          <div className="preview-box" aria-label="Sample content preview">
            <span className="preview-icon">✍️</span>
            <div>
              <h2>Featured Content</h2>
              <p>This sample content is designed to help you test the rating experience.</p>
            </div>
          </div>

          <div className="rating-buttons">
            <button className="like-button" onClick={this.handleLike}>
              👍 Like
            </button>
            <button className="dislike-button" onClick={this.handleDislike}>
              👎 Dislike
            </button>
          </div>

          <p className="feedback">{feedback}</p>

          <div className="stats">
            <div>
              <strong>{likes}</strong>
              <span>Likes</span>
            </div>
            <div>
              <strong>{dislikes}</strong>
              <span>Dislikes</span>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default ContentRating;