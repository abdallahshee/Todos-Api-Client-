export interface DbItem{

}

export interface DTO{}


export interface IRepository<T extends DbItem> {
  create(item: DTO): Promise<T |null>
  findById(id: string): Promise<T | null>
  findAll(): Promise<T[]>
  update(id: string, item: DTO): Promise<T | null>
  delete(id: string): Promise<boolean>
}
