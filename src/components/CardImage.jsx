export default function CardImage(props) {
  return <img {...props} onError={e => {
    if (!e.currentTarget.src.endsWith('/card-placeholder.svg')) e.currentTarget.src = '/card-placeholder.svg';
  }} />;
}
