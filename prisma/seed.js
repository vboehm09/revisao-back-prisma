import 'dotenv/config';
import pkg from '@prisma/client';
const { PrismaClient } = pkg;
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
    console.log('🌱 Iniciando seed...');

    await prisma.food.createMany({
        data: [
            { nome: 'Lasanha', descricao: 'Massa tradicional europeia', preco: 17.9, categoria: 'Massa'},
            { nome: 'Picanha', descricao: 'Carne da Vaca', preco: 100.0, categoria: 'Carne', available: false },
            { nome: 'Temaki Philadelfia', descricao: 'Cone de alga crocante com salmão', preco: 20.0, categoria: 'Peixe' },
            { nome: 'Strongnoff', descricao: 'Carne fatiada com molho', preco: 30.0, categoria: 'Carne' },
            { nome: 'Torta de Limão', descricao: 'Torta doce com sabor de limão', preco: 12.5, categoria: 'Sobremesa' }
        ],
    });

    console.log('✅ Seed concluído!');
}

main()
    .catch((e) => {
        console.error('❌ Erro no seed:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });