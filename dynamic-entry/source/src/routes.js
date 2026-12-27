// Walking routes for each objective, baked by flooding the player's own collision from where the last objective
// ends to where this one starts (see README: route baking). The route marker follows these round corners,
// through doors and up stairs instead of pointing through walls. Keyed by map, then objective text.
export const ROUTES = {
  checkpoint: {
    "You have been spotted: fight through the checkpoint": [[0.04,0,9.76]],
    "Clear the motor yard past the gate": [[8.6,0,-8.4],[8.6,0,-10.4]],
    "Go through the compound gate": [[6.32,0,-13.88],[2.57,0,-50.62],[2.57,0,-51.02]],
    "Clear the courtyard": [[2.57,0,-53.02],[2.73,0,-53.35],[9.52,0,-60.64],[9.52,0,-69.84],[10.32,0,-69.84]],
    "Get to the main house door": [[1.92,0,-86.64],[1.92,0.24,-101.04]],
  },
  house: {
    "Clear the entrance hall": [[-0.68,0,-6.68]],
    "Go up to the first floor": [[2.52,0,-7.08],[2.64,0,-7.84],[2.64,0,-10.24],[1.05,0,-17.09],[1.05,1.34,-20.29],[1.05,3.8,-25.09]],
    "Clear the offices": [[1.05,3.8,-33.49]],
    "Go up to the second floor": [[0.65,3.8,-33.89],[0.58,3.8,-34.69],[0.58,4.14,-43.09],[0.58,7.6,-49.49]],
    "Clear the gallery": [[-2.62,7.6,-57.09]],
    "Find the hostage on the top floor": [[-0.22,7.6,-59.89],[-0.22,7.89,-67.49],[-0.22,11.4,-73.89],[-0.22,11.4,-76.69]],
  },
  wards: {
    "Find your kit in the records room": [[-0.75,0,-26.3],[-1.95,0,-26.7],[-1.95,0,-28.7]],
    "Take the stairs up": [[-1.67,0,-26.82],[-1.3,0,-26.71],[0.7,0,-27.11],[0.7,0.41,-32.31],[0.7,3.4,-39.51]],
    "Survive the crossfire": [[5.9,3.4,-39.54]],
    "Go through to the day room": [[8.62,3.4,-40.74],[27.02,3.4,-40.74]],
    "Clear the day room": [[29.82,3.4,-39.94],[29.82,3.4,-39.14]],
    "Open the captain's safe behind the nurses' counter": [[32.26,3.4,-47.94],[32.26,3.4,-48.34]],
    "Reach the east stairs": [[32.66,3.4,-46.74],[37.42,3.4,-42.87],[44.62,3.4,-42.87]],
  },
  basement: {
    "Clear the pharmacy": [[-1.48,0,-4.68],[-1.88,0,-4.68]],
    "Head down the plant corridor": [[-0.28,0,-16.68]],
    "Clear the plant rooms": [[-1.08,0,-23.88],[-1.48,0,-23.88]],
    "Clear the generator hall": [[-0.28,0,-25.88],[-0.28,0,-42.68],[-0.68,0,-46.28],[-1.05,0,-46.78]],
    "Restart the backup generator": [[-9.05,0,-46.78]],
    "Clear the morgue": [[-0.57,0,-50.36],[-0.46,0,-65.12],[-1.14,0,-65.4]],
    "Find Dr Varga in the morgue": [[-3.94,0,-75.8]],
    "Take the service lift up with Varga": [[-0.34,0,-79],[-0.34,0,-79.8]],
  },
  hospital: {
    "Follow the back corridor with Dr Varga": [[-0.7,0,-19.5]],
    "Go out through the exit": [[-0.7,0,-45.1]],
    "Clear the ambulance bay": [[-1.03,0.35,-46.75],[-4.62,0,-54.64]],
    "Take the gatehouse": [[-5.42,0,-75.84]],
    "Get in the back of the ambulance": [[-0.98,0,-74.6],[-0.98,0,-74.2]],
  },
  docks: {
    "Get through the dock gate": [[-3.01,0,-10.68],[-4.61,0,-11.88]],
    "Cross the container yard": [[-6.61,0,-12.68],[-6.89,0.45,-12.96],[-8.25,0,-13.52],[-10.25,0,-13.52],[-10.25,0,-22.72]],
    "Clear the warehouse": [[-4.77,0,-36.6],[-4.77,0,-58.6],[-2.16,0,-61.83],[-2.16,0.03,-62.23],[-5.92,0.03,-65.99]],
    "Get Varga to the jetty": [[-5.92,0.03,-81.99],[-0.96,0,-89.82],[-0.96,0.02,-100.62]],
    "Get on the boat": [[-0.96,0.02,-108.22]],
  },
  city: {
    "Cross the rooftops": [[0.68,12,-43.46],[4.28,12,-43.46],[4.28,11.68,-53.06],[4.28,9.6,-61.06],[4.63,9.6,-67.5],[5.83,9.6,-84.7],[5.83,9.6,-87.1]],
  },
}
