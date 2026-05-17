Create Employee schema with following fields
    * empId (it should be unique)
    * nameOfEmp
    * nameOfCompany
    * designation
    * technicalSkills (Array of strings)
    * previousExperiences (Array of prevExpSchema)
    * basicPay

    Create prevExpSchema with following fields
        * companyName
        * noOfYearsWorked
    


After Employee schema is designed, implement Employee API the following operations and test it with RestClient/Postman tool

    1. Create new Employee (HTTP POST)
    2. Read all Emp profiles (HTTP GET)
    3. Read an Employee profile by empId (HTTP GET)
    4. Add new skills to an existing Employee (HTTP PUT)
    5. Add new experience to an exsiting Employee (HTTP PUT)
    6. Hike basicPay by 25% and calculate the Salary with 15% HRA   
       and  10% DA ( salary= basicPay+15% HRA on basicPay+ 10% DA on basicPay) (HTTP PUT)