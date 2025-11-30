import { directus } from '@/app/lib/directus';
import { readItems } from '@directus/sdk';
import SpecialiseClient from './SpecialiseClient';

export default async function Specialise() {
    let bannerData = [];
    
    try {
        bannerData = await directus.request(readItems('specialize'));
    } catch (error) {
        console.error('Error fetching specialize data:', error);
    }

    return <SpecialiseClient bannerData={bannerData} />
}


