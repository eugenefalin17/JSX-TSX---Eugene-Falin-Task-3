import type { Car } from './cars.const';

type CarItemProps = {
  car: Car;
};

function CarItem({ car }: CarItemProps) {
  return (
    <div className="car-item">
      <div>
        {car.brand} {car.model}
      </div>

      <div>
        {car.price} {car.сurrency}
      </div>

      <div>{car.year}</div>

      <select>
        {car.color.map((color) => (
          <option key={color}>{color}</option>
        ))}
      </select>

      <button disabled={car.isReserved}>Забронировать</button>
    </div>
  );
}

export default CarItem;
