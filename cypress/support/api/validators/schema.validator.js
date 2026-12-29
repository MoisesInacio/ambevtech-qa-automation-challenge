import Ajv from 'ajv';



const ajv = new Ajv({ allErrors: true, strict: false });



export function validateSchema(schema, data) {

    const validate = ajv.compile(schema);

    const valid = validate(data);



    expect(valid, JSON.stringify(validate.errors, null, 2)).to.equal(true);

}