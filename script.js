const whereAmI = function (lat, lng) {
    fetch(`https://geocode.xyz/${lat},${lng}?geoit=json&auth=904460109414542997888x62139`)
    .then(res => res.json())
    .then(data => {
        console.log(data);
        console.log(`You are in ${data.city}, ${data.country}`);
    });
};
whereAmI(52.508, 13.381);
whereAmI(19.037, 72.873);
whereAmI(-33.933, 18.474);
