import { createClient } from "@/lib/supabase/client";

const supabase = createClient();

export const storageService = {
    /**
     * Uploads a receipt image to Supabase Storage
     * @param file The file object from input
     * @param userId The current user's ID for the path
     * @returns The public URL of the uploaded image
     */
    async uploadReceipt(file: File, userId: string): Promise<string> {
        const fileExt = file.name.split('.').pop();
        const fileName = `${userId}/${Date.now()}.${fileExt}`;

        const { data, error } = await supabase.storage
            .from('receipts')
            .upload(fileName, file, {
                cacheControl: '3600',
                upsert: false
            });

        if (error) {
            // If bucket doesn't exist, this might fail. 
            // Instructions for Phase 0 mentioned creating the bucket.
            throw error;
        }

        const { data: { publicUrl } } = supabase.storage
            .from('receipts')
            .getPublicUrl(fileName);

        return publicUrl;
    }
};
