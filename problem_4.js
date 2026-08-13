function topRatedRestaurant(restaurants) {
    if(!Array.isArray(restaurants)|| restaurants.length===0  )
    {
        return "Invalid";
    }

    let bestRated = restaurants[0];
    for(let i=0; i<restaurants.length;i++)
    { if(restaurants[i].rating > bestRated.rating)
        {
          bestRated=restaurants[i];
        }
    }
    return bestRated.name.toUpperCase();

}
console.log(topRatedRestaurant([
    { name: "Pizza Hut", rating: 4.2 },
    { name: "Kacchi Bhai", rating: 4.8 },
    { name: "Sultan's Dine", rating: 4.5 }
]));
// KACCHI BHAI

console.log(topRatedRestaurant([
    { name: "Burger King", rating: 4.1 },
    { name: "Takeout", rating: 4.7 }
]));
// TAKEOUT

console.log(topRatedRestaurant([]));
// Invalid

console.log(topRatedRestaurant("restaurants"));
// Invalid