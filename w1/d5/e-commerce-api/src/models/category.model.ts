export interface Category {
id: number;
name: string;
description?: string;
}


export let categories: Category[] = [
{ id: 1, name: 'Elektronik', description: 'Perangkat elektronik umum' },
{ id: 2, name: 'Aksesoris', description: 'Aksesoris komputer dan lainnya' }
];