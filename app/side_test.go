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

// The side strip must be written once per user choice, not every time an animated effect moves.
func TestSideStripNotRewrittenWhileAnimating(t *testing.T) {
	eng, err := NewEngine("dist/effects.js")
	if err != nil {
		t.Fatal(err)
	}
	dev := &fakeDev{}
	a := &App{engine: eng, aula: &Aula{dev: dev}, status: map[string]string{}}
	c := defaultConfig()
	c.Fx = "fire" // animated, side follows the average keyboard color
	for i := 0; i < 20; i++ {
		for j := 0; j < 10; j++ {
			eng.Frame(0.05, a.cfgMap(c))
		}
		a.sideAt = time.Now().Add(-time.Hour) // pretend the rate limit has passed
		a.updateSide(c)
	}
	if len(dev.writes) != 1 {
		t.Fatalf("side written %d times while animating, want 1", len(dev.writes))
	}
	c.Fx = "plasma"
	a.sideAt = time.Now().Add(-time.Hour)
	a.updateSide(c)
	if len(dev.writes) != 2 {
		t.Fatalf("side not rewritten after effect change (writes=%d)", len(dev.writes))
	}
}
