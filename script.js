function nilai(angka) {
    if (angka === 0) return 0;

    const puluhan = Math.floor(angka / 10);
    const satuan = angka % 10;

    return (puluhan + satuan) % 10;
}


function rankReme(nilai) {
    return nilai === 0 ? 10 : nilai;
}

function rankLeme(nilai) {
    if (nilai === 0 || nilai === 1) {
        return 10;
    }

    return nilai;
}

function hitung(game) {

    let playerWin = 0;
    let hosterWin = 0;

    for (let hoster = 0; hoster <= 36; hoster++) {

        for (let player = 0; player <= 36; player++) {

            const hosterNilai = nilai(hoster);
            const playerNilai = nilai(player);

           
            if (game === "REME") {

                const hosterRank = rankReme(hosterNilai);
                const playerRank = rankReme(playerNilai);

                if (playerRank > hosterRank) {
                    playerWin++;
                } else {
                    hosterWin++;
                }

            }

         
            if (game === "LEME") {

                // Player mendapat 9 = auto lose
                if (playerNilai === 9) {
                    hosterWin++;
                    continue;
                }

                const hosterRank = rankLeme(hosterNilai);
                const playerRank = rankLeme(playerNilai);

                if (playerRank > hosterRank) {
                    playerWin++;
                } else {
                    hosterWin++;
                }

            }

        }

    }

    const playerProbability = (playerWin / 1369 * 100).toFixed(2);
    const hosterProbability = (hosterWin / 1369 * 100).toFixed(2);

    if (game === "REME") {

        document.getElementById("remePlayer").textContent =
            `Player Win Probability : ${playerProbability}%`;

        document.getElementById("remeHoster").textContent =
            `Hoster Win Probability : ${hosterProbability}%`;

    }

    if (game === "LEME") {

        document.getElementById("lemePlayer").textContent =
            `Player Win Probability : ${playerProbability}%`;

        document.getElementById("lemeHoster").textContent =
            `Hoster Win Probability : ${hosterProbability}%`;

    }

}

hitung("REME");
hitung("LEME");