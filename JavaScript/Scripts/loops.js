let games = ['GTA VI', 'Warframe', 'FC 27', 'Deadlock', 'Cyberpunk 2077', 'Gran Turismo', 'Minecraft', 'Red Dead Redemption 2', 'Elden Ring'];

// for(let i = 0; i<5; i++){
//     document.getElementById('games').innerHTML += '<li>' +games[i] +'</li>';
// }
0
for(let i = 0; i<games.length; i++){
    document.getElementById('games').innerHTML += '<li>' +games[i] +'</li>';
}
