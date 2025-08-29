import express from 'express'
import cors from 'cors'

const PORT = 5000;

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('api is live');
});

const isNumeric = (str) => {
    return /^[0-9]+$/.test(str);
}

const isAlphabet = (str) => {
    return /^[a-zA-Z]+$/.test(str);
}

app.post('/bfhl', async (req, res) => {
    try {
        const  { data } = req.body;
        if (!Array.isArray(data)) {
            return res.status(400).json({ message: "Could not find data or it wasn't an array", is_success: false });
        }
    
        let odd_numbers = [];
        let even_numbers = [];
        let alphabets = [];
        let special_characters = [];
        let sum = 0;
    
        data.forEach((item) => {
            if (isNumeric(item)) {
                let num = parseInt(item);
                sum += num;
    
                if (num % 2 === 0) {
                    even_numbers.push(item);
                }
                else {
                    odd_numbers.push(item);
                }
            }
            else if (isAlphabet(item)) {
                alphabets.push(item.toUpperCase());
            }
            else {
                special_characters.push(item);
            }
        });
    
        const concat = alphabets.join("").split("").reverse().map((ch, i) => (i % 2 === 0 ? ch.toUpperCase() : ch.toLowerCase())).join("");
    
        res.status(200).json({
            is_success: true,
            user_id: "charan_rajana_10072004",
            email: "charan.rajan2022@vitstudent.ac.in",
            roll_number: "22BCT0236",
            odd_numbers,
            even_numbers,
            alphabets,
            special_characters,
            sum: sum.toString(),
            concat,
        });
    } catch (err) {
        res.status(500).json({ message: "Internal server error", is_success: false });
    }
});

app.listen(PORT, () => {
    console.log(`server listening at ${PORT}`);
})

process.on("SIGINT", () => {
    console.log("Shutting down server...");
    process.exit(0);
})
