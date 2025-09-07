/*import express from "express";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt"
const app = express();
const client = new PrismaClient();


app.post("/user", (req, res) => {
    const username = req.body.username;
    const password = req.body.password;
    const hasedPassword = bcrypt.hash(password, 16);

    client.user.create({
        data: {
            username,
            password: hashedPassword
        }
    })
})
app.get("/users", async (req, res) => {
    const users = await client.user.findMany();
    res.json({
        users
    })
})

app.get("/todos/:id", async (req, res) => {
    const id = req.params.id;

    const user = await client.user.findFirst({
        where: {
            id: parseInt(id)
        },
        select: {
            todos: true,
            username: true,
            password: true,
        }
    });
    res.json({
        user
    })
})

app.listen(3000);

async function getUser() {
    const user = await client.user.findFirst({
        where: {
            id: 1
        },
        include: {
            todos: true
        }
    })

    console.log(user)
}

getUser();*/

import { Client } from 'pg';

async function insertUserAndAddress(
    username: string, 
    email: string, 
    password: string, 
    city: string, 
    country: string, 
    street: string, 
    pincode: string
) {
    const client = new Client({
        connectionString: 'postgresql://neondb_owner:npg_YVfor8X5yDHM@ep-aged-resonance-a4v2jjxs-pooler.us-east-1.aws.neon.tech/neondb?sslmode=require',
        ssl: {
            rejectUnauthorized: false
        }
    });

    try {
        await client.connect();

        // Start transaction
        await client.query('BEGIN');

        // Insert user
        const insertUserText = `
            INSERT INTO users (username, email, password)
            VALUES ($1, $2, $3)
            RETURNING id;
        `;
        const userRes = await client.query(insertUserText, [username, email, password]);
        const userId = userRes.rows[0].id;

        // Insert address
        const insertAddressText = `
            INSERT INTO addresses (user_id, city, country, street, pincode)
            VALUES ($1, $2, $3, $4, $5);
        `;
        await client.query(insertAddressText, [userId, city, country, street, pincode]);

        await client.query('COMMIT');
        console.log('User and address inserted successfully');
    } catch (err) {
        await client.query('ROLLBACK');
        console.error('Error during transaction, rolled back.', err);
    } finally {
        await client.end();
    }
}


// Example usage
/*insertUserAndAddress(
    'johndoe', 
    'john.doe@example.com', 
    'securepassword123', 
    'New York', 
    'USA', 
    '123 Broadway St', 
    '10001'
);*/