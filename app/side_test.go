package main

import (
	"testing"
	"time"
)

type fakeDev struct{ writes [][]byte }

func (f *fakeDev) Info() HidInfo { return HidInfo{OutputLen: 64} }
func (f *fakeDev) Write(b []byte) error {
	f.writes = append(f.writes, append([]byte(nil), b...))
	return nil
}
func (f *fakeDev) Input() <-chan []byte { return make(chan []byte) }
func (f *fakeDev) Close()               {}

// The side strip is written once per user choice, never while an effect animates.
func TestSideStripWrittenOnlyOnChange(t *testing.T) {
	eng, err := NewEngine("dist/effects.js")
	if err != nil {
		t.Fatal(err)
	}
	dev := &fakeDev{}
	a := &App{engine: eng, aula: &Aula{dev: dev}, status: map[string]string{}}
	c := defaultConfig()
	c.Fx = "fire"
	for i := 0; i < 20; i++ {
		eng.Frame(0.05, a.cfgMap(c))
		a.sideAt = time.Now().Add(-time.Hour)
		a.updateSide(c)
	}
	if len(dev.writes) != 1 {
		t.Fatalf("side written %d times, want 1", len(dev.writes))
	}
	c.Fx = "plasma" // changing the keyboard effect must not touch the strip
	a.sideAt = time.Now().Add(-time.Hour)
	a.updateSide(c)
	if len(dev.writes) != 1 {
		t.Fatalf("side rewritten on effect change (writes=%d)", len(dev.writes))
	}
	c.Side.Mode = 4 // the user changes the strip
	a.sideAt = time.Now().Add(-time.Hour)
	a.updateSide(c)
	if len(dev.writes) != 2 {
		t.Fatalf("side not written after user change (writes=%d)", len(dev.writes))
	}
}
