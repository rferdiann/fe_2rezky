import { NextResponse } from "next/server";
import prisma from "../../../../prisma/prisma";

 
 export async function GET() {
        
        const result = await prisma.$queryRaw`select
                a.product_id as id, a.product_name, a.product_brand, c.owner_name  from products_owners b
                left join products a on a.product_id = b.products_id
                left join owners c on c.id = b.owners_id;`;
        return NextResponse.json(result);

    }