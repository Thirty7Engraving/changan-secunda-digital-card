// Prices, variants and figures follow the linked South African model pages and their brochures.
const servicePlan = ['Service plan', '5 years / 90 000 km'];
const warranty = ['Vehicle warranty', '5 years / 150 000 km'];
const batteryWarranty = ['Battery warranty', '8 years / 150 000 km'];
const featuredVehicles = [
  {
    name: 'UNI-S', trim: '1.5T CS automatic', powertrain: 'Petrol',
    price: 389900, image: 'uni-s.webp', modelPage: 'https://www.changanmotors.co.za/uni-s/',
    metric: '6.9 L/100 km', metricLabel: 'Fuel consumption (WLTC)',
    highlights: [
      ['Boot space', '475 L'],
      ['Engine output', '138 kW · 300 Nm'],
      ['Gearbox', '7-speed dual-clutch']
    ],
    equipment: [
      ['Child seats', 'ISOFIX mounting points'],
      ['Phone connectivity', 'Android Auto & Apple CarPlay'],
      ['Fuel tank', '51 L'], servicePlan, warranty
    ]
  },
  {
    name: 'CS75 Pro', trim: '1.5T CS automatic · 5 seats', powertrain: 'Petrol',
    price: 449900, image: 'cs75-pro.webp', modelPage: 'https://www.changanmotors.co.za/cs75-pro/',
    metric: '7.5 L/100 km', metricLabel: 'Combined fuel consumption',
    highlights: [
      ['Boot with all seats up', '620 L in this five-seater'],
      ['Engine output', '138 kW · 300 Nm'],
      ['Gearbox', '7-speed dual-clutch']
    ],
    equipment: [
      ['Family features', 'Two ISOFIX mounts and rear air vents'],
      ['Seating option', 'Separate seven-seat variant available'],
      ['Phone connectivity', 'Phone screen mirroring'],
      ['Fuel tank', '55 L'], servicePlan, warranty
    ]
  },
  {
    name: 'Deepal S05', trim: 'Range-extended SUV', powertrain: 'Range extender',
    price: 699000, image: 'deepal-s05.webp', modelPage: 'https://www.changanmotors.co.za/deepal-s05/',
    metric: '175 km', metricLabel: 'Electric-only range (NEDC)',
    highlights: [
      ['Family space', '5 seats · 60/40 folding rear bench'],
      ['Motor output', '160 kW · 320 Nm'],
      ['Fast charge, 30–80%', '20 minutes']
    ],
    equipment: [
      ['Combined range', 'Over 1 000 km with petrol and battery'],
      ['Battery', '27.28 kWh'],
      ['Child seats', 'ISOFIX mounting points'],
      ['Phone connectivity', 'Android Auto & Apple CarPlay'],
      servicePlan, warranty, batteryWarranty
    ]
  },
  {
    name: 'Deepal S07', trim: 'Electric coupé-SUV · 5 seats', powertrain: 'Electric',
    price: 995900, image: 'orange.webp', modelPage: 'https://www.changanmotors.co.za/deepal-s07/',
    metric: '500 km', metricLabel: 'Electric range (WLTP)',
    highlights: [
      ['Luggage space', '445 L rear · 125 L front'],
      ['Motor output', '160 kW · 320 Nm'],
      ['Fast charge, 30–80%', '35 minutes']
    ],
    equipment: [
      ['Electric range (NEDC)', '560 km'],
      ['Battery', '80 kWh'],
      ['Child seats', 'ISOFIX mounting points'],
      ['Phone connectivity', 'Android Auto & Apple CarPlay'],
      ['Maintenance plan', '5 years / 90 000 km'], warranty, batteryWarranty
    ]
  }
];

function fillSpecifications(list, entries) {
  for (const [label, value] of entries) {
    const row = document.createElement('div');
    const term = document.createElement('dt');
    const description = document.createElement('dd');
    term.textContent = label;
    description.textContent = value;
    row.append(term, description);
    list.append(row);
  }
}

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
  fillSpecifications(listing.querySelector('.quick-specs'), vehicle.highlights);
  fillSpecifications(listing.querySelector('.extended-specs'), vehicle.equipment);
  const link = listing.querySelector('a');
  link.href = vehicle.modelPage;
  link.setAttribute('aria-label', vehicle.name + ' specifications on Changan South Africa');
  vehicleGrid.append(listing);
}
