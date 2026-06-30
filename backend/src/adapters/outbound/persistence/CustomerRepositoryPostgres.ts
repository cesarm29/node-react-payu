import pool from './DatabaseConnection';
import { ICustomerRepository } from '../../../core/ports/outbound/ICustomerRepository';
import { Customer } from '../../../core/domain/entities/Customer';

export class CustomerRepositoryPostgres implements ICustomerRepository {
  async findByEmail(email: string): Promise<Customer | null> {
    const result = await pool.query('SELECT * FROM customers WHERE email = $1', [email]);
    if (result.rows.length === 0) return null;
    return this.mapRow(result.rows[0]);
  }

  async findById(id: string): Promise<Customer | null> {
    const result = await pool.query('SELECT * FROM customers WHERE id = $1', [id]);
    if (result.rows.length === 0) return null;
    return this.mapRow(result.rows[0]);
  }

  async save(customer: Customer): Promise<void> {
    await pool.query(
      'INSERT INTO customers (id, email, name, payu_customer_id, created_at) VALUES ($1, $2, $3, $4, $5)',
      [customer.id, customer.email, customer.name, customer.payuCustomerId, customer.createdAt],
    );
  }

  async update(customer: Customer): Promise<void> {
    await pool.query(
      'UPDATE customers SET email = $1, name = $2, payu_customer_id = $3 WHERE id = $4',
      [customer.email, customer.name, customer.payuCustomerId, customer.id],
    );
  }

  private mapRow(row: any): Customer {
    return new Customer(row.id, row.email, row.name, row.payu_customer_id, row.created_at);
  }
}
