import officeRepository from "../repositories/office.repository.js";

const getAllOffices = async () => {
  return officeRepository.findAllOffices();
};

export default { getAllOffices };
