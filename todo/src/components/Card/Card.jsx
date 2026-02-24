import styles from './Card.module.css';

function Card({ children }) {
  return (
    <div className={styles['custom-card']}>
      <div className="card-body">
        { children }
      </div>
    </div>
  );
}

export default Card;
