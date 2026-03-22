"use client";
import React, { useState } from 'react';
import { useWallet } from '@solana/wallet-adapter-react';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { QRCodeCanvas } from 'qrcode.react';
import bs58 from 'bs58';

export const QRGenerator = ({ eventId }: { eventId: string }) => {
    const { publicKey, signMessage } = useWallet();
    const [qrData, setQrData] = useState<string>("");

    const handleGenerate = async () => {
        if (!publicKey || !signMessage) return;
        try {
            const timestamp = Date.now();
            const message = `EVENT_ID:${eventId}|USER:${publicKey.toBase58()}|TIME:${timestamp}`;
            const encodedMessage = new TextEncoder().encode(message);
            const signature = await signMessage(encodedMessage);
            
            const fullData = JSON.stringify({
                m: message,
                s: bs58.encode(signature),
                p: publicKey.toBase58()
            });
            setQrData(fullData);
        } catch (e) {
            console.error("Error al firmar:", e);
        }
    };

    return (
        <div className="flex flex-col items-center gap-6">
            <WalletMultiButton />
            {publicKey && (
                <button 
                    onClick={handleGenerate}
                    className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl transition-all"
                >
                    Generar Ticket QR
                </button>
            )}
            {qrData && (
                <div className="p-6 bg-white rounded-2xl shadow-2xl">
                    <QRCodeCanvas value={qrData} size={256} level="H" />
                    <p className="text-black text-center mt-2 text-xs font-mono">Ticket Verificado</p>
                </div>
            )}
        </div>
    );
};