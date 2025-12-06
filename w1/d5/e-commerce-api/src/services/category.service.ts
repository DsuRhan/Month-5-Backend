import { Category, categories } from '../models/category.model';


export class CategoryService {
static getAll(): Category[] {
return categories;
}


static getById(id: number): Category {
const cat = categories.find(c => c.id === id);
if (!cat) throw new Error('Kategori dengan ID tersebut tidak ditemukan');
return cat;
}


static create(data: { name: string; description?: string }): Category {
const newCat: Category = {
id: categories.length ? Math.max(...categories.map(c => c.id)) + 1 : 1,
...data
};
categories.push(newCat);
return newCat;
}


static update(id: number, data: Partial<Category>): Category {
const index = categories.findIndex(c => c.id === id);
if (index === -1) throw new Error('Kategori tidak ditemukan');
categories[index] = { ...categories[index], ...data };
return categories[index];
}


static delete(id: number): Category {
const index = categories.findIndex(c => c.id === id);
if (index === -1) throw new Error('Kategori tidak ditemukan');
return categories.splice(index, 1)[0];
}
}