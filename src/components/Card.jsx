import styles from './Card.module.css'; // Adicione "styles from"

function Card ({nome, tipo, imagem}) {
  return (
    <div className={styles['Card']}>
        <img className={styles['Card-img']} src={imagem}/> 
        <h2 className={styles['Card-h2']}>{nome}</h2>
        <p className={styles['Card-p']}>{tipo}</p>
    </div>
  )
}

export default Card;