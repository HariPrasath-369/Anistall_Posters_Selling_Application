// package com.example.backendproject.entity;

// import jakarta.persistence.Column;
// import jakarta.persistence.Entity;
// import jakarta.persistence.GeneratedValue;
// import jakarta.persistence.GenerationType;
// import jakarta.persistence.Id;
// import jakarta.persistence.Table;

// @Entity
// @Table(name = "user_details")
// public class SignEntity {

//     @Id
//     @GeneratedValue(strategy = GenerationType.IDENTITY)
//     private Integer id;

//     @Column(nullable = false)
//     private String name;

//     @Column(nullable = false, unique = true)
//     private String email;

//     @Column(nullable = false)
//     private String password;

//     @Column(nullable = false)
//     private String phone;

//     //  @Column(nullable = false)
//     // private String provider;

//     public SignEntity() {}


//     public SignEntity(String name, String email, String password, String phone,String provider) {
//         this.name = name;
//         this.email = email;
//         this.password = password;
//         this.phone = phone;
//         //   this.provider = provider;
    
//         }

//     //     public String getProvider() {
//     //     return provider;    }
//     // public void setProvider(String provider) {
//     //     this.provider = provider;}

//     public Integer getId() {
//         return id;
//     }

//     public String getName() {
//         return name;
//     }

//     public void setName(String name) {
//         this.name = name;
//     }

//     public String getEmail() {
//         return email;
//     }

//     public void setEmail(String email) {
//         this.email = email;
//     }

//     public String getPassword() {
//         return password;
//     }
 
//     public void setPassword(String password) {
//         this.password = password;
//     }

//     public String getPhone() {
//         return phone;
//     }
 
//     public void setPhone(String phone) {
//         this.phone = phone;
//     }
// }
