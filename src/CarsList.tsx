import { carsList } from './cars.const';
import CarItem from './CarItem';

function CarsList() {
  return (
    <div className="cars-list">
      <div className="cars-header">
        <div>Марка</div>
        <div>Цена</div>
        <div>Год</div>
        <div>Цвет</div>
        <div>Действие</div>
      </div>
      {carsList.map((car) => (
        <CarItem key={`${car.brand}-${car.model}`} car={car} />
      ))}
    </div>
  );
}

export default CarsList;
