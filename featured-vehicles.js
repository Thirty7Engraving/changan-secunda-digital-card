// Edit these listings to change the featured models, prices and specifications.
const featuredVehicles = [
  {
    name: 'UNI-S', trim: '1.5T CS automatic', powertrain: 'Petrol',
    price: 389900, image: 'uni-s.webp', modelPage: 'https://www.changanmotors.co.za/uni-s/',
    metric: '6.9 L/100 km', metricLabel: 'Fuel consumption (WLTC)',
    detail: '138 kW · 7-speed dual-clutch',
    connectivity: 'Android Auto & Apple CarPlay'
  },
  {
    name: 'CS75 Pro', trim: '1.5T CS automatic · 5 seats', powertrain: 'Petrol',
    price: 449900, image: 'cs75-pro.webp', modelPage: 'https://www.changanmotors.co.za/cs75-pro/',
    metric: '7.5 L/100 km', metricLabel: 'Combined fuel consumption',
    detail: '138 kW · 7-speed dual-clutch',
    connectivity: 'Phone screen mirroring'
  },
  {
    name: 'Deepal S05', trim: 'Range-extended SUV', powertrain: 'Range extender',
    price: 699000, image: 'deepal-s05.webp', modelPage: 'https://www.changanmotors.co.za/deepal-s05/',
    metric: '175 km', metricLabel: 'Electric-only range (NEDC)',
    detail: 'Over 1 000 km with petrol and battery',
    connectivity: 'Android Auto & Apple CarPlay'
  },
  {
    name: 'Deepal S07', trim: 'Electric coupé-SUV', powertrain: 'Electric',
    price: 995900, image: 'orange.webp', modelPage: 'https://www.changanmotors.co.za/deepal-s07/',
    metric: '560 km', metricLabel: 'Electric range (NEDC)',
    detail: '160 kW · 80 kWh battery',
    connectivity: 'Android Auto & Apple CarPlay'
  }
];

const vehicleGrid = document.getElementById('vehicle-grid');
const vehicleTemplate = document.getElementById('vehicle-listing');
for (const vehicle of featuredVehicles) {
  const listing = vehicleTemplate.content.cloneNode(true);
  const photo = listing.querySelector('img');
  photo.src = vehicle.image;
  photo.alt = vehicle.name;
  for (const element of listing.querySelectorAll('[data-field]')) {
    element.textContent = vehicle[element.dataset.field];
  }
  listing.querySelector('.vehicle-price strong').textContent =
    'R' + new Intl.NumberFormat('en-ZA').format(vehicle.price).replace(/\D/g, ' ');
  const link = listing.querySelector('a');
  link.href = vehicle.modelPage;
  link.setAttribute('aria-label', vehicle.name + ' specifications on Changan South Africa');
  vehicleGrid.append(listing);
}
