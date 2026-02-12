package com.wellnesshub.backend.entity;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.JoinColumn;
import javax.persistence.ManyToOne;
import javax.persistence.Table;
@Entity
@Table(name = "sessions")
public class Session {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long sessionId;

    @ManyToOne
    @JoinColumn(name = "patient_id")
    private users patient;

    @ManyToOne
    @JoinColumn(name = "practitioner_id")
    private users practitioner;

    private String sessionStatus;

    public Session() {}

    public Long getSessionId() { return sessionId; }
    public void setSessionId(Long sessionId) { this.sessionId = sessionId; }

    public users getPatient() { return patient; }
    public void setPatient(users patient) { this.patient = patient; }

    public users getPractitioner() { return practitioner; }
    public void setPractitioner(users practitioner) { this.practitioner = practitioner; }

    public String getSessionStatus() { return sessionStatus; }
    public void setSessionStatus(String sessionStatus) { this.sessionStatus = sessionStatus; }
}

