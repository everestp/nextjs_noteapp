import { NextResponse } from "next/server"




export async function GET() {
    const currentTime = new Date()

    return NextResponse.json({
        timestamp :currentTime.toISOString(),
        readble : currentTime.toLocaleDateString(),
        unix : currentTime.getTime(),
        message :"Time APi called sucessfully",
        requestid: Math.random.toString(36).substring(2 ,15)
    })
    
}