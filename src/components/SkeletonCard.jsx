// Nuevo componente: SkeletonCard para mostrar animación de carga
// Reemplaza el texto plano "Cargando..." con tarjetas animadas
import "./SkeletonCard.css";

const SkeletonCard = () => {
  return (
    <div className="skeleton-card">
      <div className="skeleton-image"></div>
      <div className="skeleton-text"></div>
      <div className="skeleton-text short"></div>
    </div>
  );
};

export default SkeletonCard;
