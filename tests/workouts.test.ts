import { expect, it } from "vitest";
import { FitnessWorkoutsCard } from "../src/cards/fitness-workouts-card";

it("totals workout distances separately by reported unit", () => {
  const card = new FitnessWorkoutsCard();
  card.setConfig({
    type: "custom:fitness-workouts-card",
    workouts: [
      { name: "Run", distance_entity: "sensor.run" },
      { name: "Walk", distance_entity: "sensor.walk" },
      { name: "Ride", distance_entity: "sensor.ride" },
      { name: "Swim", distance_entity: "sensor.swim" }
    ]
  });
  card.hass = {
    states: {
      "sensor.run": { state: "2.5", attributes: { unit_of_measurement: "mi" } },
      "sensor.walk": { state: "1.5", attributes: { unit_of_measurement: "mi" } },
      "sensor.ride": { state: "3", attributes: { unit_of_measurement: "km" } },
      "sensor.swim": { state: "unavailable", attributes: { unit_of_measurement: "m" } }
    }
  };

  expect(JSON.stringify(card["totalRow"]())).toContain("4.00 mi / 3.0 km");
});
