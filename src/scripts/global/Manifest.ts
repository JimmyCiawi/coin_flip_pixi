import coin_1 from '../../assets/coins/coin_1.png';
import coin_2 from '../../assets/coins/coin_2.png';
import coin_3 from '../../assets/coins/coin_3.png';
import coin_4 from '../../assets/coins/coin_4.png';
import coin_5 from '../../assets/coins/coin_5.png';
import coin_6 from '../../assets/coins/coin_6.png';
import coin_7 from '../../assets/coins/coin_7.png';
import coin_8 from '../../assets/coins/coin_8.png';
import coin_9 from '../../assets/coins/coin_9.png';

export const manifest = {
    bundles: [
        {
            name: 'coins-flip',
            assets: [
                { alias: "coin_1", src: coin_1 },
                { alias: "coin_2", src: coin_2 },
                { alias: "coin_3", src: coin_3 },
                { alias: "coin_4", src: coin_4 },
                { alias: "coin_5", src: coin_5 },
                { alias: "coin_6", src: coin_6 },
                { alias: "coin_7", src: coin_7 },
                { alias: "coin_8", src: coin_8 },
                { alias: "coin_9", src: coin_9 }
            ]
        }
    ]
};