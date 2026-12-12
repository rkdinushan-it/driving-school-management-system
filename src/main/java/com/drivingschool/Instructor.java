package com.drivingschool;


import jakarta.persistence.*;

@Entity
public class Instructor {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private int age;
    private String nic;
    private String phone;
    private String address;
    private String experience; // e.g. "5 years"
    private String vehicleType; // Car / Bike / Van

    //Constructors
    public Instructor() {}

    public Instructor(String name, int age, String nic, String phone, String address, String experience, String vehicleType) {
        this.name = name;
        this.age = age;
        this.nic = nic;
        this.phone = phone;
        this.address = address;
        this.experience = experience;
        this.vehicleType = vehicleType;
    }

    // Getters and Setters
    public Long getId() { return id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public int getAge() { return age; }
    public void setAge(int age) { this.age = age; }

    public String getNic() { return nic; }
    public void setNic(String nic) { this.nic = nic; }

    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }

    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }

    public String getExperience() { return experience; }
    public void setExperience(String experience) { this.experience = experience; }

    public String getVehicleType() { return vehicleType; }
    public void setVehicleType(String vehicleType) { this.vehicleType = vehicleType; }
}
