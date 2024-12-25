import request from 'supertest';
import app from 'index';

export const login = async (request:request.SuperTestStatic) => {
    const response = await request(app)
        .post('/api/auth/login')
        .send({ email: "superadmin@blueprint.com", password: "Blueprint@2024" })

    return response;
}